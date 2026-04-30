# Board Game(machi koro)

## Overview
Machi Koro is a fast-paced board game for 2-4 players. Each player wants to develop the city on their own terms in order to complete all of the landmarks under construction faster than their rivals. On their turn, each player rolls one or two dice. If the sum of the dice rolled matches the number of a building that a player owns, they get the effect of that building; in some cases opponents will also benefit from your dice (just as you can benefit from theirs). Then, with money in hand a player can build a landmark or a new building, ideally adding to the wealth of their city on future turns. The first player to construct all of their landmarks wins!
(detailed information for the game:https://boardgamegeek.com/boardgame/143884/machi-koro)

## Data Model
The application currently stores Users, Rooms, and Games. 

An Example User:

```javascript
{
  username: "player1",           // the player's username
  hash: "hashed_password",       // password hash for security
  state: "in_lobby"              // can be "in_lobby" or "in_game"
}
```

An Example Room:
```javascript
{
  roomName: "Room1",
  password: "123",               // null means no password required
  host: "userId1",               // reference to User
  players: ["userId1", "userId2"], // array of User references
  selectedGame: "Machi Koro",    // name of the selected game (null if not selected)
  gameId: "gameId1",             // reference to Game (null if game not started)
  status: "waiting",              // can be "waiting" or "in_progress"
  createdAt: "2024-01-01T00:00:00Z"
}
```

An Example Game:
```javascript
{
  players: ["userId1", "userId2"], // array of User references
  turn: "userId1",                 // reference to User (current player's turn)
  boardState: {                    // Map structure
    "userId1": { 
      coins: 3, 
      buildings: ["Wheat Field", "Bakery"], 
      landmarks: ["Train Station"],
      hasBoughtThisTurn: false
    },
    "userId2": { 
      coins: 5, 
      buildings: ["Cafe"], 
      landmarks: [],
      hasBoughtThisTurn: false
    }
  },
  diceRollHistory: [4, 2, 5],     // array of dice roll values
  status: "in_progress",           // "in_progress" or "finished"
  winner: "userId1"                // reference to User (only set when game is finished)
}
```


## [Link to Commented First Draft Schema](db.mjs) 


## Wireframes
/home - page for log in or register
![list create](documentation/login:register.PNG)
/home/lobby - page for waiting to join a game or host a game
![list](documentation/lobby.PNG)
/home/lobby/slug - page in the room
![list](documentation/room.PNG)
/home/game/slug - page while playing

## Site map
![](documentation/site_map.PNG)

## User Stories or Use Cases
1. as non-registered user, I can register a new account with the site
2. as a user, I can log in to the site
3. as a user, I can host a room or join a room
4. as a host of the room, I can decide which game we are going to play and start the game when the requirement(number of players) is fulfilled.
5. as a user, I can click on the images and buttons to make decision in the game. 

## Research Topics
* (5 points) Integrate user authentication
    * Implemented user registration and login with secure password hashing using bcrypt
    * Used express-session and cookie-parser for session management
    * Maintains user state (in_lobby/in_game) and tracks authenticated sessions
    * Password validation (minimum 6 characters) and secure password storage
    * Room password protection using bcrypt hashing

* (5 points) Real-Time Communication with Socket.io
    * Implemented bidirectional real-time communication between server and clients
    * Broadcasts game state updates to all players in real-time
    * Handles game actions (dice rolls, building purchases, turn changes) with instant synchronization
    * Manages game room connections and disconnections
    * Supports major card selection and special game events

* (3 points) Tailwind CSS
    * Used Tailwind CSS utility-first CSS framework for rapid UI development
    * Implemented responsive design with grid and flexbox layouts
    * Created modern, visually appealing UI with gradient backgrounds, rounded corners, and shadow effects
    * Applied consistent color scheme and spacing throughout the application
    * Used Tailwind's hover and transition utilities for interactive elements
    * Implemented responsive card layouts for game elements (buildings, landmarks, players)

## [Link to Initial Main Project File](app.mjs) 
https://github.com/nyu-csci-ua-0467-001-002-fall-2025/final-project-Wumingshi-RUNERROR

## Annotations / References Used
1. [Socket.io](https://socket.io/docs/v4/server-api/) - Real-time bidirectional event-based communication library for WebSocket connections
2. [Express.js](https://expressjs.com/) - Fast, unopinionated web framework for Node.js
3. [Mongoose](https://mongoosejs.com/docs/) - MongoDB object modeling tool for Node.js
4. [bcrypt](https://www.npmjs.com/package/bcrypt) - Password hashing library for secure password storage
5. [express-session](https://www.npmjs.com/package/express-session) - Session middleware for Express.js
6. [Tailwind CSS](https://tailwindcss.com/docs) - Utility-first CSS framework for rapid UI development

