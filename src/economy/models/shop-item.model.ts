import { Schema, model } from "mongoose";

const ShopItemSchema = new Schema({
  guildId: { type: String, required: true, index: true },
  itemId:  { type: String, required: true },
  name:    { type: String, required: true },
  price:   { type: Number, required: true, min: 0 },
  data:    { type: Schema.Types.Mixed }
}, { timestamps: true });

ShopItemSchema.index({ guildId: 1, itemId: 1 }, { unique: true });

export const ShopItem = model("shop_items", ShopItemSchema);
