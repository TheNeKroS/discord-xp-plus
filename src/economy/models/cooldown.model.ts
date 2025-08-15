import { Schema, model } from "mongoose";

const CooldownSchema = new Schema({
  guildId: { type: String, required: true, index: true },
  userId:  { type: String, required: true, index: true },
  action:  { type: String, required: true, index: true },
  readyAt: { type: Date,   required: true }
}, { timestamps: true });

CooldownSchema.index({ guildId: 1, userId: 1, action: 1 }, { unique: true });

export const Cooldown = model("economy_cooldowns", CooldownSchema);
