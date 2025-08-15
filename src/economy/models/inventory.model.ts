import { Schema, model } from "mongoose";

const InventorySchema = new Schema({
  guildId: { type: String, required: true, index: true },
  userId:  { type: String, required: true, index: true },
  itemId:  { type: String, required: true, index: true },
  qty:     { type: Number, required: true, default: 0, min: 0 }
}, { timestamps: true });

InventorySchema.index({ guildId: 1, userId: 1, itemId: 1 }, { unique: true });

export const Inventory = model("user_inventory", InventorySchema);
