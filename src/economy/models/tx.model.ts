import { Schema, model } from "mongoose";

const TxSchema = new Schema({
  ts:      { type: Date,   required: true, default: () => new Date() },
  guildId: { type: String, required: true, index: true },
  type:    { type: String, required: true, enum: ['ADD','REMOVE','WORK','BUY','TRANSFER','DEPOSIT','WITHDRAW','INTEREST'] },
  fromId:  { type: String },
  toId:    { type: String },
  amount:  { type: Number, required: true, min: 0 },
  meta:    { type: Schema.Types.Mixed }
}, { timestamps: true });

TxSchema.index({ guildId: 1, ts: -1 });

export const EconomyTx = model("economy_tx", TxSchema);
