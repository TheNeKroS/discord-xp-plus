import { Schema, model } from "mongoose";

const LevelsSchema = new Schema({
  userID:  { type: String, required: true, index: true },
  guildID: { type: String, required: true, index: true },
  xp:      { type: Number, default: 0 },
  level:   { type: Number, default: 0 },
  lastUpdated: { type: Date, default: () => new Date() },
}, { timestamps: true });

LevelsSchema.index({ guildID: 1, userID: 1 }, { unique: true });

export const LevelsModel = model("levels", LevelsSchema);
