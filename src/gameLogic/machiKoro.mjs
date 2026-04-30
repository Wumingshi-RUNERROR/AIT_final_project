// Machi Koro Game Logic

// Card definitions with their properties
export const MACHI_KORO_CARDS = {
  // Primary Industry (Blue) - Everyone gets money
  'Wheat Field': {
    name: 'Wheat Field',
    cost: 1,
    activationNumbers: [1],
    type: 'primary',
    effect: 'Earn 1 coin from the bank',
    income: 1,
    image: 'wheat_field.jpg',
    color: 'blue'
  },
  'Ranch': {
    name: 'Ranch',
    cost: 1,
    activationNumbers: [2],
    type: 'primary',
    effect: 'Earn 1 coin from the bank',
    income: 1,
    image: 'ranch.jpg',
    color: 'blue'
  },
  'Forest': {
    name: 'Forest',
    cost: 3,
    activationNumbers: [5],
    type: 'primary',
    effect: 'Earn 1 coin from the bank',
    income: 1,
    image: 'forest.jpg',
    color: 'blue'
  },
  'Mine': {
    name: 'Mine',
    cost: 6,
    activationNumbers: [9],
    type: 'primary',
    effect: 'Earn 5 coins from the bank',
    income: 5,
    image: 'mine.jpg',
    color: 'blue'
  },
  'Apple Orchard': {
    name: 'Apple Orchard',
    cost: 3,
    activationNumbers: [10],
    type: 'primary',
    effect: 'Earn 3 coins from the bank',
    income: 3,
    image: 'apple_orchard.jpg',
    color: 'blue'
  },

  // Secondary Industry (Green) - Get money from the bank
  'Bakery': {
    name: 'Bakery',
    cost: 1,
    activationNumbers: [2, 3],
    type: 'secondary',
    effect: 'Earn 1 coin from the bank',
    income: 1,
    image: 'bakery.jpg',
    color: 'green'
  },
  'Convenience Store': {
    name: 'Convenience Store',
    cost: 2,
    activationNumbers: [4],
    type: 'secondary',
    effect: 'Earn 3 coins from the bank',
    income: 3,
    image: 'convenience_store.jpg',
    color: 'green'
  },
  'Cheese Factory': {
    name: 'Cheese Factory',
    cost: 5,
    activationNumbers: [7],
    type: 'factory',
    effect: 'Earn 3 coins from the bank for each Ranch you own',
    income: 0, // Special calculation
    image: 'cheese_factory.jpg',
    color: 'green'
  },
  'Furniture Factory': {
    name: 'Furniture Factory',
    cost: 3,
    activationNumbers: [8],
    type: 'factory',
    effect: 'Earn 3 coins from the bank for each Forest and Mine you own',
    income: 0, // Special calculation
    image: 'furniture_factory.jpg',
    color: 'green'
  },
  'Fruit and Vegetable Market': {
    name: 'Fruit and Vegetable Market',
    cost: 2,
    activationNumbers: [11, 12],
    type: 'secondary', // Special secondary card with calculation
    effect: 'Earn 2 coins from the bank for each Wheat Field and Apple Orchard you own',
    income: 0, // Special calculation - handled in processDiceRoll
    image: 'fruit_and_vegetable_market.jpg',
    color: 'green'
  },

  // Restaurants (Red) - Take money from other players
  'Cafe': {
    name: 'Cafe',
    cost: 2,
    activationNumbers: [3],
    type: 'restaurant',
    effect: 'Take 1 coin from the player who rolled',
    income: 1,
    target: 'roller',
    image: 'cafe.jpg',
    color: 'red'
  },
  'Family Restaurant': {
    name: 'Family Restaurant',
    cost: 3,
    activationNumbers: [9, 10],
    type: 'restaurant',
    effect: 'Take 2 coins from the player who rolled',
    income: 2,
    target: 'roller',
    image: 'family_restaurant.jpg',
    color: 'red'
  },

  // Major Establishments (Purple) - Special effects
  'Stadium': {
    name: 'Stadium',
    cost: 6,
    activationNumbers: [6],
    type: 'major',
    effect: 'Take 2 coins from all players',
    income: 2,
    target: 'all',
    image: 'stadium.jpg',
    color: 'purple'
  },
  'TV Station': {
    name: 'TV Station',
    cost: 7,
    activationNumbers: [6],
    type: 'major',
    effect: 'Take 5 coins from one player',
    income: 5,
    target: 'choose',
    image: 'tv_station.jpg',
    color: 'purple'
  },
  'Business Center': {
    name: 'Business Center',
    cost: 8,
    activationNumbers: [6],
    type: 'major',
    effect: 'Trade one establishment with another player',
    income: 0,
    target: 'trade',
    image: 'business_center.jpg',
    color: 'purple'
  },

  // Landmarks
  'Train Station': {
    name: 'Train Station',
    cost: 4,
    activationNumbers: [],
    type: 'landmark',
    effect: 'You may roll 1 or 2 dice',
    image: 'train_station_face.jpg',
    imageBack: 'train_station_back.jpg',
    color: 'landmark'
  },
  'Shopping Mall': {
    name: 'Shopping Mall',
    cost: 10,
    activationNumbers: [],
    type: 'landmark',
    effect: 'Each of your Cafe and Family Restaurant earn +1 coin',
    image: 'shopping_mall_face.jpg',
    imageBack: 'shopping_mall_back.png',
    color: 'landmark'
  },
  'Amusement Park': {
    name: 'Amusement Park',
    cost: 16,
    activationNumbers: [],
    type: 'landmark',
    effect: 'If you roll doubles, take another turn',
    image: 'amusement_park_face.jpg',
    imageBack: 'amusement_park_back.jpg',
    color: 'landmark'
  },
  'Radio Tower': {
    name: 'Radio Tower',
    cost: 22,
    activationNumbers: [],
    type: 'landmark',
    effect: 'Once per turn, you may reroll the dice',
    image: 'radio_tower_face.jpg',
    imageBack: 'radio_tower_back.jpg',
    color: 'landmark'
  }
};

// Initial card supply (how many of each card available)
export const CARD_SUPPLY = {
  'Wheat Field': 6,
  'Ranch': 6,
  'Forest': 6,
  'Mine': 6,
  'Apple Orchard': 6,
  'Bakery': 6,
  'Convenience Store': 6,
  'Cheese Factory': 6,
  'Furniture Factory': 6,
  'Fruit and Vegetable Market': 6,
  'Cafe': 6,
  'Family Restaurant': 6,
  'Stadium': 4,
  'TV Station': 4,
  'Business Center': 4
};

// Calculate income from a card activation
export function calculateCardIncome(cardName, playerBuildings, diceValue, rollerId, currentPlayerId) {
  const card = MACHI_KORO_CARDS[cardName];
  if (!card) return 0;

  // Check if card activates on this dice value
  if (!card.activationNumbers.includes(diceValue)) {
    return 0;
  }

  switch (card.type) {
    case 'primary':
      // Blue cards - everyone gets money from bank
      return card.income;

    case 'secondary':
      // Green cards - get money from bank
      return card.income;

    case 'factory':
      // Special factory cards
      if (cardName === 'Cheese Factory') {
        const ranchCount = playerBuildings.filter(b => b === 'Ranch').length;
        return ranchCount * 3;
      }
      if (cardName === 'Furniture Factory') {
        const forestMineCount = playerBuildings.filter(b => b === 'Forest' || b === 'Mine').length;
        return forestMineCount * 3;
      }
      if (cardName === 'Fruit and Vegetable Market') {
        const wheatAppleCount = playerBuildings.filter(b => b === 'Wheat Field' || b === 'Apple Orchard').length;
        return wheatAppleCount * 2;
      }
      return 0;

    case 'restaurant':
      // Red cards - take from roller (only if not the owner)
      if (card.target === 'roller' && rollerId !== currentPlayerId) {
        return card.income;
      }
      return 0;

    case 'major':
      // Purple cards - special effects
      if (cardName === 'Stadium' && card.target === 'all') {
        return card.income; // Will be handled specially
      }
      return 0;

    default:
      return 0;
  }
}

// Get available cards for purchase
// Note: Initial buildings (Wheat Field and Bakery) don't count towards supply
export function getAvailableCards(gameState, playerCount = 0) {
  const available = {};
  const initialBuildings = ['Wheat Field', 'Bakery'];
  const initialBuildingCount = initialBuildings.reduce((count, buildingName) => {
    return count + (CARD_SUPPLY[buildingName] ? playerCount : 0);
  }, 0);
  
  Object.keys(CARD_SUPPLY).forEach(cardName => {
    const totalInGame = Object.values(gameState.boardState || {})
      .reduce((sum, playerState) => {
        return sum + (playerState.buildings?.filter(b => b === cardName).length || 0);
      }, 0);
    
    // Subtract initial buildings from total count
    let adjustedTotal = totalInGame;
    if (initialBuildings.includes(cardName)) {
      adjustedTotal = Math.max(0, totalInGame - playerCount);
    }
    
    const remaining = CARD_SUPPLY[cardName] - adjustedTotal;
    if (remaining > 0) {
      available[cardName] = {
        ...MACHI_KORO_CARDS[cardName],
        available: remaining
      };
    }
  });
  return available;
}

// Check win condition (all 4 landmarks built)
export function checkWinCondition(playerLandmarks) {
  const requiredLandmarks = ['Train Station', 'Shopping Mall', 'Amusement Park', 'Radio Tower'];
  return requiredLandmarks.every(landmark => playerLandmarks.includes(landmark));
}

// Process dice roll and activate cards
export function processDiceRoll(gameState, diceValue, rollerId, skipMajorCards = false) {
  const updates = {};
  const allPlayers = Object.keys(gameState.boardState || {});

  // First pass: Activate primary (blue) cards for all players
  // Secondary (green) and factory cards only activate for the roller
  allPlayers.forEach(playerId => {
    const playerState = gameState.boardState[playerId];
    if (!playerState) return;

    let income = 0;
    const buildings = playerState.buildings || [];

    // Activate primary and secondary industry cards
    buildings.forEach(buildingName => {
      const card = MACHI_KORO_CARDS[buildingName];
      if (!card) return;

      // Primary (blue) cards - everyone gets money when anyone rolls
      if (card.type === 'primary' && card.activationNumbers.includes(diceValue)) {
        income += card.income;
      }

      // Secondary (green) cards - only owner gets money when they roll
      if (card.type === 'secondary' && card.activationNumbers.includes(diceValue) && playerId === rollerId) {
        // Special handling for Fruit and Vegetable Market
        if (buildingName === 'Fruit and Vegetable Market') {
          const wheatAppleCount = buildings.filter(b => b === 'Wheat Field' || b === 'Apple Orchard').length;
          income += wheatAppleCount * 2;
        } else {
          income += card.income;
          // Shopping Mall bonus: Bakery and Convenience Store earn +1 coin
          const landmarks = playerState.landmarks || [];
          if (landmarks.includes('Shopping Mall') && 
              (buildingName === 'Bakery' || buildingName === 'Convenience Store')) {
            income += 1;
          }
        }
      }

      // Factory cards - only owner gets money when they roll
      if (card.type === 'factory' && card.activationNumbers.includes(diceValue) && playerId === rollerId) {
        if (buildingName === 'Cheese Factory') {
          const ranchCount = buildings.filter(b => b === 'Ranch').length;
          income += ranchCount * 3;
        }
        if (buildingName === 'Furniture Factory') {
          const forestMineCount = buildings.filter(b => b === 'Forest' || b === 'Mine').length;
          income += forestMineCount * 3;
        }
      }
    });

    if (income > 0) {
      if (!updates[playerId]) {
        updates[playerId] = { coins: playerState.coins || 3 };
      }
      updates[playerId].coins += income;
    }
  });

  // Second pass: Handle restaurant cards (red) - take from roller
  const rollerState = gameState.boardState[rollerId];
  if (rollerState) {
    let totalLoss = 0;
    
    allPlayers.forEach(playerId => {
      if (playerId === rollerId) return; // Skip roller
      
      const playerState = gameState.boardState[playerId];
      const buildings = playerState.buildings || [];
      
      buildings.forEach(buildingName => {
        const card = MACHI_KORO_CARDS[buildingName];
        if (card && card.type === 'restaurant' && card.activationNumbers.includes(diceValue)) {
          let loss = card.income;
          
          // Shopping Mall bonus: Cafe and Family Restaurant earn +1 coin
          const landmarks = playerState.landmarks || [];
          if (landmarks.includes('Shopping Mall') && 
              (buildingName === 'Cafe' || buildingName === 'Family Restaurant')) {
            loss += 1;
          }
          
          totalLoss += loss;
          
          // Restaurant owner gains
          if (!updates[playerId]) {
            updates[playerId] = { coins: playerState.coins || 3 };
          }
          updates[playerId].coins += loss;
        }
      });
    });

    // Roller loses coins (but not below 0)
    if (totalLoss > 0) {
      if (!updates[rollerId]) {
        updates[rollerId] = { coins: rollerState.coins || 3 };
      }
      const currentCoins = updates[rollerId].coins;
      updates[rollerId].coins = Math.max(0, currentCoins - totalLoss);
    }
  }

  // Third pass: Handle major establishments (purple) - only if not skipped
  if (!skipMajorCards) {
    allPlayers.forEach(playerId => {
      if (playerId === rollerId) return; // Stadium owner doesn't pay themselves
      
      const playerState = gameState.boardState[playerId];
      const buildings = playerState.buildings || [];
      
      buildings.forEach(buildingName => {
        const card = MACHI_KORO_CARDS[buildingName];
        if (card && buildingName === 'Stadium' && card.activationNumbers.includes(diceValue)) {
          // Stadium owner takes 2 from all other players
          allPlayers.forEach(targetPlayerId => {
            if (targetPlayerId === playerId) return; // Don't take from self
            
            const targetState = gameState.boardState[targetPlayerId];
            if (!targetState) return;
            
            if (!updates[targetPlayerId]) {
              updates[targetPlayerId] = { coins: targetState.coins || 3 };
            }
            
            const loss = Math.min(2, updates[targetPlayerId].coins);
            updates[targetPlayerId].coins -= loss;
            
            if (!updates[playerId]) {
              updates[playerId] = { coins: playerState.coins || 3 };
            }
            updates[playerId].coins += loss;
          });
        }
      });
    });
  }

  return updates;
}

// Process major card effect (Stadium, TV Station, Business Center)
export function processMajorCard(gameState, buildingName, ownerId, targetPlayerId = null) {
  const updates = {};
  const allPlayers = Object.keys(gameState.boardState || {});
  const ownerState = gameState.boardState[ownerId];
  
  if (!ownerState) return updates;

  switch (buildingName) {
    case 'Stadium': {
      // Take 2 coins from all other players
      allPlayers.forEach(playerId => {
        if (playerId === ownerId) return; // Don't take from self
        
        const playerState = gameState.boardState[playerId];
        if (!playerState) return;
        
        if (!updates[playerId]) {
          updates[playerId] = { coins: playerState.coins || 3 };
        }
        
        const loss = Math.min(2, updates[playerId].coins);
        updates[playerId].coins -= loss;
        
        if (!updates[ownerId]) {
          updates[ownerId] = { coins: ownerState.coins || 3 };
        }
        updates[ownerId].coins += loss;
      });
      break;
    }
    case 'TV Station': {
      // Take 5 coins from target player
      if (!targetPlayerId || targetPlayerId === ownerId) {
        return updates; // Invalid target
      }
      
      const targetState = gameState.boardState[targetPlayerId];
      if (!targetState) return updates;
      
      // Get target's current coins from updates or base state
      const targetCurrentCoins = updates[targetPlayerId]?.coins ?? (targetState.coins || 3);
      const loss = Math.min(5, targetCurrentCoins);
      
      // Apply loss to target
      updates[targetPlayerId] = { coins: targetCurrentCoins - loss };
      
      // Apply gain to owner
      if (!updates[ownerId]) {
        updates[ownerId] = { coins: ownerState.coins || 3 };
      }
      updates[ownerId].coins += loss;
      break;
    }
    case 'Business Center': {
      // Trade one establishment with another player
      // This is handled separately via a different action
      // For now, just return empty updates
      break;
    }
  }

  return updates;
}

// Helper function to convert Map to object
export function convertBoardStateToObject(boardStateMap) {
  const boardStateObj = {};
  if (boardStateMap) {
    boardStateMap.forEach((value, key) => {
      boardStateObj[key.toString()] = {
        coins: value.coins || 3,
        buildings: value.buildings || [],
        landmarks: value.landmarks || [],
        hasBoughtThisTurn: value.hasBoughtThisTurn || false
      };
    });
  }
  return boardStateObj;
}

// Validate building purchase
export function validateBuildingPurchase(card, playerState, buildingName, game, isLandmark) {
  if (!card) {
    return { valid: false, error: 'Invalid building' };
  }

  if (playerState.coins < card.cost) {
    return { valid: false, error: 'Not enough coins' };
  }

  const specialCards = ['Stadium', 'TV Station', 'Business Center'];
  const isSpecialCard = specialCards.includes(buildingName);
  
  if ((isSpecialCard || isLandmark) && 
      ((playerState.buildings || []).includes(buildingName) || 
       (playerState.landmarks || []).includes(buildingName))) {
    return { valid: false, error: 'You can only own one of this card' };
  }

  // Check card availability in supply (for non-landmarks)
  if (!isLandmark) {
    const boardStateObj = convertBoardStateToObject(game.boardState);
    const playerCount = game.players ? game.players.length : 0;
    const availableCards = getAvailableCards({ boardState: boardStateObj }, playerCount);
    if (!availableCards[buildingName] || availableCards[buildingName].available <= 0) {
      return { valid: false, error: 'Card not available' };
    }
  }

  return { valid: true };
}

// Process building purchase
export function processBuildingPurchase(playerState, card, buildingName) {
  const coinsBefore = playerState.coins;
  playerState.coins -= card.cost;
  
  if (card.type === 'landmark') {
    if (!playerState.landmarks) playerState.landmarks = [];
    playerState.landmarks.push(buildingName);
  } else {
    if (!playerState.buildings) playerState.buildings = [];
    playerState.buildings.push(buildingName);
  }
  
  playerState.hasBoughtThisTurn = true;
  
  return {
    success: true,
    coinsBefore,
    coinsAfter: playerState.coins,
    cost: card.cost
  };
}

// ================================================================
// Private helpers used by action handlers
// ================================================================

function _applyUpdatesToGame(game, updates) {
  Object.keys(updates).forEach(playerId => {
    if (!game.boardState.has(playerId)) {
      game.boardState.set(playerId, {
        coins: 3,
        buildings: [],
        landmarks: [],
        hasBoughtThisTurn: false
      });
    }
    const playerState = game.boardState.get(playerId);
    playerState.coins = Math.max(0, updates[playerId].coins);
    if (playerState.hasBoughtThisTurn === undefined) {
      playerState.hasBoughtThisTurn = false;
    }
  });
}

async function _broadcastGameState(io, gameId, Game) {
  const updatedGame = await Game.findById(gameId)
    .populate('players', 'username')
    .populate('turn', 'username');
  if (!updatedGame) return;
  io.to(`game-${gameId}`).emit('game-state', {
    gameId: updatedGame._id,
    players: updatedGame.players.map(p => ({ id: p._id, username: p.username })),
    currentTurn: updatedGame.turn
      ? updatedGame.turn._id
      : (updatedGame.players[0] ? updatedGame.players[0]._id : null),
    boardState: convertBoardStateToObject(updatedGame.boardState)
  });
}

// ================================================================
// Private action handlers
// ================================================================

async function _handleDiceRolled({ game, payload, socket, io, gameId, Game }) {
  const { playerId, diceValue, numDice, die1, die2, isReroll } = payload;

  // Save state snapshot for Radio Tower reroll (only on first roll)
  if (!isReroll) {
    const stateSnapshot = {};
    if (game.boardState) {
      game.boardState.forEach((value, key) => {
        stateSnapshot[key.toString()] = {
          coins: value.coins || 3,
          buildings: [...(value.buildings || [])],
          landmarks: [...(value.landmarks || [])]
        };
      });
    }
    if (!game._stateSnapshot) game._stateSnapshot = new Map();
    game._stateSnapshot.set(playerId, stateSnapshot);
  }

  game.diceRollHistory.push(diceValue);

  const boardStateObj = convertBoardStateToObject(game.boardState);
  const rollerState = game.boardState.get(playerId);
  const rollerBuildings = rollerState?.buildings || [];
  const majorCards = ['Stadium', 'TV Station', 'Business Center'];
  const ownedMajorCards = rollerBuildings.filter(b => majorCards.includes(b));
  const hasBoughtBuilding = rollerState?.hasBoughtThisTurn || false;

  // Check for doubles / Amusement Park
  let isDoubles = false;
  let hasAmusementPark = false;
  if (!hasBoughtBuilding && numDice === 2 && die1 && die2) {
    isDoubles = die1 === die2;
    if (isDoubles) {
      hasAmusementPark = (rollerState?.landmarks || []).includes('Amusement Park');
    }
  }

  // Rolled 6 with major cards → ask player which card to activate
  if (diceValue === 6 && ownedMajorCards.length > 0 && !hasBoughtBuilding) {
    await game.save();
    socket.emit('choose-major-card', { gameId, availableCards: ownedMajorCards, diceValue });
    io.to(`game-${gameId}`).emit('game-action', {
      action: 'dice-rolled',
      payload: { diceValue, playerId, numDice, die1, die2, isDoubles: isDoubles && hasAmusementPark }
    });
    return;
  }

  const updates = processDiceRoll({ boardState: boardStateObj }, diceValue, playerId);
  _applyUpdatesToGame(game, updates);
  await game.save();

  io.to(`game-${gameId}`).emit('game-action', {
    action: 'dice-rolled',
    payload: { diceValue, playerId, numDice, die1, die2, isDoubles: isDoubles && hasAmusementPark, isReroll: isReroll || false }
  });
  await _broadcastGameState(io, gameId, Game);
}

async function _handleDiceReroll({ game, payload, socket, io, gameId, Game }) {
  const { playerId, diceValue, numDice, die1, die2 } = payload;

  // Restore snapshot before re-processing
  if (game._stateSnapshot && game._stateSnapshot.has(playerId)) {
    const snapshot = game._stateSnapshot.get(playerId);
    Object.keys(snapshot).forEach(pid => {
      const saved = snapshot[pid];
      if (game.boardState.has(pid)) {
        const s = game.boardState.get(pid);
        s.coins = saved.coins;
        s.buildings = [...saved.buildings];
        s.landmarks = [...saved.landmarks];
      } else {
        game.boardState.set(pid, {
          coins: saved.coins,
          buildings: [...saved.buildings],
          landmarks: [...saved.landmarks],
          hasBoughtThisTurn: false
        });
      }
    });
    game._stateSnapshot.delete(playerId);
  }

  const boardStateObj = convertBoardStateToObject(game.boardState);
  const rollerState = game.boardState.get(playerId);
  const hasBoughtBuilding = rollerState?.hasBoughtThisTurn || false;
  let isDoubles = false;
  let hasAmusementPark = false;
  if (!hasBoughtBuilding && numDice === 2 && die1 && die2) {
    isDoubles = die1 === die2;
    if (isDoubles) {
      hasAmusementPark = (rollerState?.landmarks || []).includes('Amusement Park');
    }
  }

  const updates = processDiceRoll({ boardState: boardStateObj }, diceValue, playerId, true);
  _applyUpdatesToGame(game, updates);
  await game.save();

  io.to(`game-${gameId}`).emit('game-action', {
    action: 'dice-rolled',
    payload: { diceValue, playerId, numDice, die1, die2, isReroll: true, isDoubles: isDoubles && hasAmusementPark }
  });
  await _broadcastGameState(io, gameId, Game);
}

async function _handleActivateMajorCard({ game, payload, socket, io, gameId, Game }) {
  const { buildingName, diceValue, targetPlayerId, playerId } = payload;

  const playerState = game.boardState.get(playerId);
  if (playerState?.hasBoughtThisTurn) {
    socket.emit('error', { message: 'Cannot activate major cards after purchasing a building' });
    return;
  }

  const boardStateObj = convertBoardStateToObject(game.boardState);
  const majorUpdates = processMajorCard({ boardState: boardStateObj }, buildingName, playerId, targetPlayerId);
  const regularUpdates = processDiceRoll({ boardState: boardStateObj }, diceValue, playerId, true);

  // Merge regular coin changes on top of major card changes
  Object.keys(regularUpdates).forEach(pid => {
    const baseCoins = boardStateObj[pid]?.coins || 3;
    const change = regularUpdates[pid].coins - baseCoins;
    if (!majorUpdates[pid]) {
      majorUpdates[pid] = { coins: baseCoins + change };
    } else {
      majorUpdates[pid].coins += change;
    }
  });

  _applyUpdatesToGame(game, majorUpdates);
  await game.save();

  io.to(`game-${gameId}`).emit('game-action', { action: 'activate-major-card', payload });
  await _broadcastGameState(io, gameId, Game);
}

async function _handleBusinessCenterTrade({ game, payload, socket, io, gameId, Game }) {
  const { playerId, myBuilding, targetPlayerId, targetBuilding, diceValue } = payload;

  const currentTurnId = game.turn ? game.turn.toString() : (game.players[0]?.toString() || null);
  if (currentTurnId !== playerId) {
    socket.emit('error', { message: 'It\'s not your turn' });
    return;
  }

  for (const pid of [playerId, targetPlayerId]) {
    if (!game.boardState.has(pid)) {
      game.boardState.set(pid, { coins: 3, buildings: [], landmarks: [], hasBoughtThisTurn: false });
    }
  }

  const playerState = game.boardState.get(playerId);
  const targetState = game.boardState.get(targetPlayerId);
  const playerBuildings = playerState.buildings || [];
  const targetBuildings = targetState.buildings || [];

  if (!playerBuildings.includes(myBuilding)) {
    socket.emit('error', { message: 'You don\'t have that building' });
    return;
  }
  if (!targetBuildings.includes(targetBuilding)) {
    socket.emit('error', { message: 'Target player doesn\'t have that building' });
    return;
  }

  const myCard = MACHI_KORO_CARDS[myBuilding];
  const targetCard = MACHI_KORO_CARDS[targetBuilding];
  if (!myCard || myCard.color === 'purple') {
    socket.emit('error', { message: 'Cannot trade purple buildings' });
    return;
  }
  if (!targetCard || targetCard.color === 'purple') {
    socket.emit('error', { message: 'Cannot trade purple buildings' });
    return;
  }

  // Swap one instance of each building
  playerBuildings.splice(playerBuildings.indexOf(myBuilding), 1);
  playerBuildings.push(targetBuilding);
  targetBuildings.splice(targetBuildings.indexOf(targetBuilding), 1);
  targetBuildings.push(myBuilding);
  playerState.buildings = playerBuildings;
  targetState.buildings = targetBuildings;

  // Process dice roll income effects after the trade
  const boardStateObj = convertBoardStateToObject(game.boardState);
  const regularUpdates = processDiceRoll({ boardState: boardStateObj }, diceValue, playerId, true);
  Object.keys(regularUpdates).forEach(pid => {
    const baseCoins = boardStateObj[pid]?.coins || 3;
    const change = regularUpdates[pid].coins - baseCoins;
    const state = game.boardState.get(pid);
    if (state) state.coins = Math.max(0, (state.coins || 3) + change);
  });

  await game.save();

  io.to(`game-${gameId}`).emit('game-action', {
    action: 'building-traded',
    payload: { playerId, targetPlayerId, myBuilding, targetBuilding }
  });
  await _broadcastGameState(io, gameId, Game);
}

async function _handleBuildingPurchased({ game, payload, socket, io, gameId, Game }) {
  const { buildingName, playerId } = payload;
  const card = MACHI_KORO_CARDS[buildingName];

  const currentTurnId = game.turn ? game.turn.toString() : (game.players[0]?.toString() || null);
  if (currentTurnId !== playerId) {
    socket.emit('error', { message: 'It\'s not your turn' });
    return;
  }

  if (!game.boardState.has(playerId)) {
    game.boardState.set(playerId, { coins: 3, buildings: [], landmarks: [], hasBoughtThisTurn: false });
  }
  const playerState = game.boardState.get(playerId);

  if (playerState.hasBoughtThisTurn) {
    socket.emit('error', { message: 'You can only buy one building per turn' });
    return;
  }

  const isLandmark = card?.type === 'landmark';
  const validation = validateBuildingPurchase(card, playerState, buildingName, game, isLandmark);
  if (!validation.valid) {
    socket.emit('error', { message: validation.error });
    return;
  }

  const purchaseResult = processBuildingPurchase(playerState, card, buildingName);
  console.log(`Player ${playerId} purchasing ${buildingName}: ${purchaseResult.coinsBefore} - ${purchaseResult.cost} = ${purchaseResult.coinsAfter}`);

  await game.save();
  await _broadcastGameState(io, gameId, Game);
}

async function _handleTurnChanged({ game, payload, socket, io, gameId, Game, User, Room }) {
  const previousPlayerId = game.turn ? game.turn.toString() : null;

  if (previousPlayerId) {
    const previousPlayerState = game.boardState.get(previousPlayerId);
    if (previousPlayerState) {
      const hasWon = checkWinCondition(previousPlayerState.landmarks || []);
      if (hasWon) {
        const winnerUser = await User.findById(previousPlayerId);
        const winnerUsername = winnerUser?.username || 'Unknown';
        const room = await Room.findOne({ gameId });
        const roomId = room?._id.toString() || null;

        if (room) {
          room.status = 'waiting';
          room.gameId = null;
          room.selectedGame = null;
          await room.save();
          const playerIds = game.players.map(p => p._id || p);
          await User.updateMany({ _id: { $in: playerIds } }, { $set: { state: 'in_lobby' } });
        }

        io.to(`game-${gameId}`).emit('game-victory', {
          winnerId: previousPlayerId,
          winnerUsername,
          roomId
        });
        game.status = 'finished';
        game.winner = previousPlayerId;
        await game.save();
        return;
      }
    }
  }

  game.turn = payload.nextPlayerId;
  if (game.boardState) {
    game.boardState.forEach(value => { value.hasBoughtThisTurn = false; });
  }
  if (game._stateSnapshot) game._stateSnapshot.clear();
  await game.save();

  io.to(`game-${gameId}`).emit('game-action', { action: 'turn-changed', payload });
  await _broadcastGameState(io, gameId, Game);
}

// ================================================================
// Public dispatcher — the only entry point for app.mjs to call
// ================================================================

export async function handleAction(context) {
  const { action } = context;
  switch (action) {
    case 'dice-rolled':           return await _handleDiceRolled(context);
    case 'dice-reroll':           return await _handleDiceReroll(context);
    case 'activate-major-card':   return await _handleActivateMajorCard(context);
    case 'business-center-trade': return await _handleBusinessCenterTrade(context);
    case 'building-purchased':    return await _handleBuildingPurchased(context);
    case 'turn-changed':          return await _handleTurnChanged(context);
    default:
      throw new Error(`Unknown Machi Koro action: ${action}`);
  }
}

