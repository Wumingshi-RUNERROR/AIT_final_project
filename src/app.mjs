import express from 'express'
import path from 'path'
import { Server } from "socket.io";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from 'url';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { createServer } from 'http';
import { User, Room, Game } from './db.mjs';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-this-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false,
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Serve static files from templates directory
app.use(express.static(path.join(__dirname, '../static/templates')));
// Serve board game pictures
app.use('/pictures', express.static(path.join(__dirname, '../static/images/board_games')));
// Serve machi koro card images
app.use('/cards', express.static(path.join(__dirname, '../static/images/machi_koro')));

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Clean up database on server startup
    try {
      // Delete all rooms
      const roomsDeleted = await Room.deleteMany({});
      console.log(`Cleaned up ${roomsDeleted.deletedCount} room(s)`);
      
      // Reset all users to in_lobby state
      const usersReset = await User.updateMany(
        { state: { $ne: 'in_lobby' } },
        { $set: { state: 'in_lobby' } }
      );
      console.log(`Reset ${usersReset.modifiedCount} user(s) to in_lobby state`);
      
      console.log('Database cleanup completed');
    } catch (cleanupError) {
      console.error('Error during database cleanup:', cleanupError);
    }
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  
  // For HTML page requests, redirect to login
  if (req.accepts('html')) {
    return res.redirect('/');
  }
  
  // For API requests, return JSON error
  res.status(401).json({ error: 'Authentication required' });
};

// Routes
// Root route - serve login/register page
app.get('/', (req, res) => {
  if (req.session && req.session.userId) {
    res.redirect('/lobby');
  } else {
    res.sendFile(path.join(__dirname, '../static/templates/index.html'));
  }
});

// Register route
app.post('/api/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }
    
    // Hash password
    const bcrypt = await import('bcrypt');
    const saltRounds = 10;
    const hash = await bcrypt.default.hash(password, saltRounds);
    
    // Create new user
    const user = new User({
      username,
      hash,
      state: 'in_lobby'
    });
    
    await user.save();
    
    // Set session
    req.session.userId = user._id;
    req.session.username = user.username;
    
    res.json({ 
      success: true, 
      user: { 
        id: user._id, 
        username: user.username,
        state: user.state 
      } 
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed. Please try again.' });
  }
});

// Login route
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    
    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    
    // Verify password
    const bcrypt = await import('bcrypt');
    const isValid = await bcrypt.default.compare(password, user.hash);
    
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    
    // Set session
    req.session.userId = user._id;
    req.session.username = user.username;
    
    res.json({ 
      success: true, 
      user: { 
        id: user._id, 
        username: user.username,
        state: user.state 
      } 
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed. Please try again.' });
  }
});

// Logout route
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.clearCookie('connect.sid');
    res.json({ success: true });
  });
});

// Check auth status
app.get('/api/auth/status', (req, res) => {
  if (req.session && req.session.userId) {
    res.json({ 
      authenticated: true, 
      user: { 
        id: req.session.userId, 
        username: req.session.username 
      } 
    });
  } else {
    res.json({ authenticated: false });
  }
});

// Protected route example (for lobby)
app.get('/lobby', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, '../static/templates/lobby.html'));
});

// Room page route
app.get('/room/:roomId', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, '../static/templates/room.html'));
});

// Game page route
app.get('/game/:gameId', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, '../static/templates/game.html'));
});

// Room routes
// Create a new room
app.post('/api/rooms/create', requireAuth, async (req, res) => {
  try {
    const { roomName, password } = req.body;
    const userId = req.session.userId;

    if (!roomName || roomName.trim().length === 0) {
      return res.status(400).json({ error: 'Room name is required' });
    }

    // Hash password if provided
    let hashedPassword = null;
    if (password && password.trim().length > 0) {
      const bcrypt = await import('bcrypt');
      hashedPassword = await bcrypt.default.hash(password, 10);
    }

    // Create room
    const room = new Room({
      roomName: roomName.trim(),
      password: hashedPassword,
      host: userId,
      players: [userId],
      status: 'waiting'
    });

    await room.save();

    // Update user state
    await User.findByIdAndUpdate(userId, { state: 'in_game' });

    res.json({
      success: true,
      room: {
        id: room._id,
        roomName: room.roomName,
        hasPassword: !!hashedPassword
      }
    });
  } catch (error) {
    console.error('Create room error:', error);
    if (error.code === 11000) {
      // Duplicate key error
      return res.status(400).json({ error: 'Room name already exists' });
    }
    res.status(500).json({ error: 'Failed to create room. Please try again.' });
  }
});

// Join a room by room name
app.post('/api/rooms/join', requireAuth, async (req, res) => {
  try {
    const { roomName, password } = req.body;
    const userId = req.session.userId;

    if (!roomName || roomName.trim().length === 0) {
      return res.status(400).json({ error: 'Room name is required' });
    }

    // Find room by room name (case-insensitive)
    const room = await Room.findOne({ roomName: { $regex: new RegExp(`^${roomName.trim()}$`, 'i') } }).populate('players', 'username');

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    // Check if room is full or in progress
    if (room.status === 'in_progress') {
      return res.status(400).json({ error: 'Room is already in progress' });
    }

    // Check if user is already in the room
    if (room.players.some(p => p._id.toString() === userId.toString())) {
      return res.status(400).json({ error: 'You are already in this room' });
    }

    // Check password if room has one
    if (room.password) {
      if (!password) {
        return res.status(401).json({ error: 'Password required' });
      }
      const bcrypt = await import('bcrypt');
      const isValid = await bcrypt.default.compare(password, room.password);
      if (!isValid) {
        return res.status(401).json({ error: 'Invalid password' });
      }
    }

    // Add user to room
    room.players.push(userId);
    await room.save();

    // Update user state
    await User.findByIdAndUpdate(userId, { state: 'in_game' });

    res.json({
      success: true,
      room: {
        id: room._id,
        roomName: room.roomName,
        players: room.players.map(p => ({
          id: p._id,
          username: p.username
        }))
      }
    });
  } catch (error) {
    console.error('Join room error:', error);
    res.status(500).json({ error: 'Failed to join room. Please try again.' });
  }
});

// Leave a room
app.post('/api/rooms/:roomId/leave', requireAuth, async (req, res) => {
  try {
    const { roomId } = req.params;
    const userId = req.session.userId;

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    // Remove user from room
    room.players = room.players.filter(p => p._id.toString() !== userId.toString());
    
    // If the host left, assign a new host or delete the room if empty
    if (room.host._id.toString() === userId.toString()) {
      if (room.players.length > 0) {
        // Assign the first remaining player as new host
        room.host = room.players[0];
      } else {
        // Delete the room if no players left
        await Room.findByIdAndDelete(roomId);
        // Update user state
        await User.findByIdAndUpdate(userId, { state: 'in_lobby' });
        return res.json({
          success: true,
          message: 'You left the room and it was deleted because it was empty'
        });
      }
    }

    await room.save();

    // Update user state
    await User.findByIdAndUpdate(userId, { state: 'in_lobby' });

    res.json({
      success: true,
      message: 'You have left the room'
    });
  } catch (error) {
    console.error('Leave room error:', error);
    res.status(500).json({ error: 'Failed to leave room' });
  }
});

// Search for available rooms (optional - for listing/searching rooms)
app.get('/api/rooms/search', requireAuth, async (req, res) => {
  try {
    const { query } = req.query;
    const searchQuery = { status: 'waiting' };
    
    if (query) {
      searchQuery.roomName = { $regex: query, $options: 'i' };
    }

    const rooms = await Room.find(searchQuery)
      .select('roomName status players createdAt')
      .populate('host', 'username')
      .limit(20)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      rooms: rooms.map(room => ({
        id: room._id,
        roomName: room.roomName,
        host: room.host.username,
        playerCount: room.players.length,
        hasPassword: !!room.password,
        createdAt: room.createdAt
      }))
    });
  } catch (error) {
    console.error('Search rooms error:', error);
    res.status(500).json({ error: 'Failed to search rooms' });
  }
});

// Get room details
app.get('/api/rooms/:roomId', requireAuth, async (req, res) => {
  try {
    const { roomId } = req.params;
    const room = await Room.findById(roomId)
      .populate('players', 'username')
      .populate('host', 'username');

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    res.json({
      success: true,
      room: {
        id: room._id,
        roomName: room.roomName,
        host: {
          id: room.host._id,
          username: room.host.username
        },
        players: room.players.map(p => ({
          id: p._id,
          username: p.username
        })),
        status: room.status,
        selectedGame: room.selectedGame,
        gameId: room.gameId
      }
    });
  } catch (error) {
    console.error('Get room error:', error);
    res.status(500).json({ error: 'Failed to get room details' });
  }
});

// Kick a player from the room (host only)
app.post('/api/rooms/:roomId/kick', requireAuth, async (req, res) => {
  try {
    const { roomId } = req.params;
    const { playerId } = req.body;
    const userId = req.session.userId;

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    // Check if user is the host
    if (room.host.toString() !== userId.toString()) {
      return res.status(403).json({ error: 'Only the host can kick players' });
    }

    // Check if trying to kick the host
    if (playerId === room.host.toString()) {
      return res.status(400).json({ error: 'Cannot kick the host' });
    }

    // Remove player from room
    room.players = room.players.filter(
      p => p.toString() !== playerId
    );
    await room.save();

    // Update user state back to lobby
    await User.findByIdAndUpdate(playerId, { state: 'in_lobby' });

    res.json({
      success: true,
      message: 'Player kicked successfully'
    });
  } catch (error) {
    console.error('Kick player error:', error);
    res.status(500).json({ error: 'Failed to kick player' });
  }
});

// Game requirements configuration
const GAME_REQUIREMENTS = {
  'Machi Koro': { minPlayers: 2, maxPlayers: 4 },
  'Monopoly': { minPlayers: 2, maxPlayers: 8 },
  'Catan': { minPlayers: 3, maxPlayers: 4 },
  'Risk': { minPlayers: 2, maxPlayers: 6 },
  'Chess': { minPlayers: 2, maxPlayers: 2 },
  'Checkers': { minPlayers: 2, maxPlayers: 2 }
};

// Select a game for the room (host only)
app.post('/api/rooms/:roomId/select-game', requireAuth, async (req, res) => {
  try {
    const { roomId } = req.params;
    const { gameName } = req.body;
    const userId = req.session.userId;

    if (!gameName || gameName.trim().length === 0) {
      return res.status(400).json({ error: 'Game name is required' });
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    // Check if user is the host
    if (room.host.toString() !== userId.toString()) {
      return res.status(403).json({ error: 'Only the host can select a game' });
    }

    // Update selected game
    room.selectedGame = gameName.trim();
    await room.save();

    res.json({
      success: true,
      message: 'Game selected successfully',
      selectedGame: room.selectedGame,
      requirements: GAME_REQUIREMENTS[gameName.trim()] || null
    });
  } catch (error) {
    console.error('Select game error:', error);
    res.status(500).json({ error: 'Failed to select game' });
  }
});

// Start the game (host only)
app.post('/api/rooms/:roomId/start-game', requireAuth, async (req, res) => {
  try {
    const { roomId } = req.params;
    const userId = req.session.userId;

    const room = await Room.findById(roomId).populate('players');

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    // Check if user is the host
    if (room.host.toString() !== userId.toString()) {
      return res.status(403).json({ error: 'Only the host can start the game' });
    }

    // Check if game is already started
    if (room.status === 'in_progress') {
      return res.status(400).json({ error: 'Game is already in progress' });
    }

    // Check if a game is selected
    if (!room.selectedGame) {
      return res.status(400).json({ error: 'Please select a game first' });
    }

    // Get game requirements
    const requirements = GAME_REQUIREMENTS[room.selectedGame];
    if (!requirements) {
      return res.status(400).json({ error: 'Invalid game selected' });
    }

    // Check player count
    const playerCount = room.players.length;
    if (playerCount < requirements.minPlayers) {
      return res.status(400).json({ 
        error: `This game requires at least ${requirements.minPlayers} players. Currently ${playerCount} player(s).` 
      });
    }

    if (playerCount > requirements.maxPlayers) {
      return res.status(400).json({ 
        error: `This game supports at most ${requirements.maxPlayers} players. Currently ${playerCount} player(s).` 
      });
    }

    // Create a new Game instance
    const { Game } = await import('./db.mjs');
    
    // Extract player IDs (room.players is populated, so we need _id)
    const playerIds = room.players.map(p => p._id || p);
    
    const game = new Game({
      gameType: room.selectedGame, // Store the game type
      players: playerIds,
      turn: playerIds[0], // First player starts
      diceRollHistory: [],
      boardState: new Map()
    });

    // Initialize board state for each player
    // Each player starts with 3 coins, 1 Wheat Field, and 1 Bakery
    playerIds.forEach(playerId => {
      const playerIdString = playerId.toString();
      game.boardState.set(playerIdString, {
        coins: 3,
        buildings: ['Wheat Field', 'Bakery'], // Starting buildings
        landmarks: [],
        hasBoughtThisTurn: false
      });
    });

    await game.save();

    // Update room status and link game
    room.status = 'in_progress';
    room.gameId = game._id;
    await room.save();

    // Update all players' state to in_game
    await User.updateMany(
      { _id: { $in: playerIds } },
      { $set: { state: 'in_game' } }
    );

    res.json({
      success: true,
      message: 'Game started successfully!',
      game: {
        id: game._id,
        players: room.players.map(p => ({
          id: p._id || p,
          username: p.username || 'Unknown'
        })),
        currentTurn: playerIds[0]
      }
    });
  } catch (error) {
    console.error('Start game error:', error);
    res.status(500).json({ error: 'Failed to start game' });
  }
});

// Get game details
app.get('/api/games/:gameId', requireAuth, async (req, res) => {
  try {
    const { gameId } = req.params;
    const userId = req.session.userId;

    const game = await Game.findById(gameId)
      .populate('players', 'username')
      .populate('turn', 'username');

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    // Check if user is part of this game
    const isPlayer = game.players.some(p => p._id.toString() === userId.toString());
    if (!isPlayer) {
      return res.status(403).json({ error: 'You are not part of this game' });
    }

    // Convert boardState Map to object
    const boardStateObj = {};
    if (game.boardState) {
      game.boardState.forEach((value, key) => {
        boardStateObj[key.toString()] = {
          coins: value.coins || 3,
          buildings: value.buildings || [],
          landmarks: value.landmarks || [],
          hasBoughtThisTurn: value.hasBoughtThisTurn || false
        };
      });
    }

    res.json({
      success: true,
      game: {
        id: game._id,
        gameType: game.gameType || 'Machi Koro',
        players: game.players.map(p => ({
          id: p._id,
          username: p.username
        })),
        currentTurn: game.turn ? {
          id: game.turn._id,
          username: game.turn.username
        } : game.players[0] ? {
          id: game.players[0]._id,
          username: game.players[0].username
        } : null,
        boardState: boardStateObj,
        diceRollHistory: game.diceRollHistory || []
      }
    });
  } catch (error) {
    console.error('Get game error:', error);
    res.status(500).json({ error: 'Failed to get game details' });
  }
});

// Cancel a game and return all players to their room
app.post('/api/games/:gameId/cancel', requireAuth, async (req, res) => {
  try {
    const { gameId } = req.params;

    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    const room = await Room.findOne({ gameId });
    if (!room) {
      return res.status(404).json({ error: 'Room not found for this game' });
    }

    const roomId = room._id.toString();

    // Reset room to waiting state (idempotent — safe to call multiple times)
    if (room.status === 'in_progress') {
      room.status = 'waiting';
      room.gameId = null;
      await room.save();

      // Reset player states back to in_lobby so they can rejoin the room flow
      const playerIds = game.players.map(p => p._id || p);
      await User.updateMany(
        { _id: { $in: playerIds } },
        { $set: { state: 'in_lobby' } }
      );
    }

    // Push all players in the socket room back to the room page
    io.to(`game-${gameId}`).emit('game-cancelled', { roomId });

    res.json({ success: true, roomId });
  } catch (error) {
    console.error('Cancel game error:', error);
    res.status(500).json({ error: 'Failed to cancel game' });
  }
});

// Load the appropriate game handler module based on game type
async function loadGameHandler(gameType) {
  switch (gameType) {
    case 'Machi Koro':
      return await import('./gameLogic/machiKoro.mjs');
    // Future games: add a case here and create the matching gameLogic/<name>.mjs
    default:
      throw new Error(`No handler registered for game type: "${gameType}"`);
  }
}

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Join game room
  socket.on('join-game', async (data) => {
    try {
      const { gameId } = data;
      socket.join(`game-${gameId}`);
      console.log(`Socket ${socket.id} joined game ${gameId}`);
      
      // Emit game state to the newly joined player
      const game = await Game.findById(gameId)
        .populate('players', 'username')
        .populate('turn', 'username');
      
      if (game) {
        // Convert boardState Map to object
        const boardStateObj = {};
        if (game.boardState) {
          game.boardState.forEach((value, key) => {
            boardStateObj[key.toString()] = {
              coins: value.coins || 3,
              buildings: value.buildings || [],
              landmarks: value.landmarks || []
            };
          });
        }

        socket.emit('game-state', {
          gameId: game._id,
          players: game.players.map(p => ({ id: p._id, username: p.username })),
          currentTurn: game.turn ? game.turn._id : (game.players[0] ? game.players[0]._id : null),
          boardState: boardStateObj
        });
      }
    } catch (error) {
      console.error('Error joining game:', error);
      socket.emit('error', { message: 'Failed to join game' });
    }
  });

  // Leave game room
  socket.on('leave-game', async (data) => {
    try {
      const { gameId, userId } = data;
      socket.leave(`game-${gameId}`);
      console.log(`User ${userId} (Socket ${socket.id}) left game ${gameId}`);
      
      // Notify other players that someone left
      io.to(`game-${gameId}`).emit('player-left', {
        userId,
        message: `A player has left the game`
      });
    } catch (error) {
      console.error('Error leaving game:', error);
    }
  });

  // Handle game actions — dispatch to the correct game logic module
  socket.on('game-action', async (data) => {
    try {
      const { gameId, action, payload } = data;

      const game = await Game.findById(gameId);
      if (!game) {
        socket.emit('error', { message: 'Game not found' });
        return;
      }

      const gameHandler = await loadGameHandler(game.gameType || 'Machi Koro');
      await gameHandler.handleAction({ game, action, payload, socket, io, gameId, Game, User, Room });
    } catch (error) {
      console.error('Error handling game action:', error);
      socket.emit('error', { message: 'Failed to process game action' });
    }
  });


  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    // Note: Players will remain in their game rooms and can reconnect
    // Only explicitly calling leave-game or the game ending will remove them
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { app, io };
