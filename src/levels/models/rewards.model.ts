import { Schema, model } from "mongoose";

const RewardsSchema = new Schema({
  guildId: { type: String, required: true, index: true },
  level:   { type: Number, required: true },
  roleId:  { type: String, required: true }
}, { timestamps: true });

RewardsSchema.index({ guildId: 1, level: 1 }, { unique: true });

export const RewardsModel = model("role_rewards", RewardsSchema);
