import { Schema, model } from "mongoose";

const SettingsSchema = new Schema({
  guildId:             { type: String, required: true, unique: true },
  currencySymbol:      { type: String, required: true, default: "$" },
  workCooldownSec:     { type: Number, required: true, default: 3600 },
  defaultAPY:          { type: Number, required: true, default: 0.10 },
  interestIntervalSec: { type: Number, required: true, default: 86400 }
}, { timestamps: true });

export const EconomySettings = model("economy_settings", SettingsSchema);
