// db.mjs
import mongoose from "mongoose";

const { Schema, model } = mongoose;

// ----------------------------
// User Schema
// ----------------------------
const UserSchema = new Schema({
  username: { type: String, required: true, unique: true },
  hash: { type: String, required: true },
  state: { type: String, enum: ["in_lobby", "in_game"], default: "in_lobby" }
});

// ----------------------------
// Room Schema
// ----------------------------
const RoomSchema = new Schema({
  roomName: { type: String, required: true, unique: true },
  password: { type: String, default: null }, // null means no password required
  host: { type: Schema.Types.ObjectId, ref: "User", required: true },
  players: [{ type: Schema.Types.ObjectId, ref: "User" }],
  selectedGame: { type: String, default: null }, // Name of the selected game
  gameId: { type: Schema.Types.ObjectId, ref: "Game" },
  status: { type: String, enum: ["waiting", "in_progress"], default: "waiting" },
  createdAt: { type: Date, default: Date.now }
});

// ----------------------------
// Game Schema
// ----------------------------
const GameSchema = new Schema({
  gameType: { type: String, default: 'Machi Koro' }, // Name of the game being played
  players: [{ type: Schema.Types.ObjectId, ref: "User" }],
  turn: { type: Schema.Types.ObjectId, ref: "User" },
  boardState: {
    type: Map,
    of: new Schema({
      coins: { type: Number, default: 3 },
      buildings: [{ type: String }],
      landmarks: [{ type: String }]
    })
  },
  diceRollHistory: [{ type: Number }]
});

// ----------------------------
// Model Exports
// ----------------------------
export const User = model("User", UserSchema);
export const Room = model("Room", RoomSchema);
export const Game = model("Game", GameSchema);
