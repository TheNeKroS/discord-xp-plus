import { Schema, model } from "mongoose";

const EconomyUserSchema = new Schema({
  guildId: { type: String, required: true, index: true },
  userId:  { type: String, required: true, index: true },
  balance: { type: Number, default: 0, min: 0 },
  bank:    { type: Number, default: 0, min: 0 }
}, { timestamps: true });

EconomyUserSchema.index({ guildId: 1, userId: 1 }, { unique: true });

export const EconomyUser = model("economy_users", EconomyUserSchema);
