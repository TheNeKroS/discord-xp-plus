import { Schema, model } from "mongoose";

const SavingsSchema = new Schema({
  guildId:       { type: String, required: true, index: true },
  userId:        { type: String, required: true, index: true },
  apy:           { type: Number, required: true },
  lastAccruedAt: { type: Date,   required: true }
}, { timestamps: true });

SavingsSchema.index({ guildId: 1, userId: 1 }, { unique: true });

export const Savings = model("savings_accounts", SavingsSchema);
