import { EconomyUser } from "../models/economy-user.model";
import { EconomyTx } from "../models/tx.model";
import { ensureUser } from "../utils/settings.util";

export async function add(guildId: string, userId: string, amount: number, reason="ADD") {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  await ensureUser(guildId, userId);
  await EconomyUser.updateOne({ guildId, userId }, { $inc: { balance: amount } });
  await EconomyTx.create({ guildId, type: 'ADD', toId: userId, amount, meta: { reason } });
}

export async function remove(guildId: string, userId: string, amount: number, reason="REMOVE") {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  const out = await EconomyUser.updateOne(
    { guildId, userId, balance: { $gte: amount } },
    { $inc: { balance: -amount } }
  );
  if (out.modifiedCount === 0) throw new Error("Insufficient funds");
  await EconomyTx.create({ guildId, type: 'REMOVE', fromId: userId, amount, meta: { reason } });
}

export async function balance(guildId: string, userId: string) {
  const doc = await EconomyUser.findOne({ guildId, userId }, { balance: 1, bank: 1, _id: 0 });
  return { wallet: doc?.balance ?? 0, bank: doc?.bank ?? 0 };
}

export async function transfer(guildId: string, fromId: string, toId: string, amount: number) {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  const out = await EconomyUser.updateOne(
    { guildId, userId: fromId, balance: { $gte: amount } },
    { $inc: { balance: -amount } }
  );
  if (out.modifiedCount === 0) throw new Error("Insufficient funds");
  await EconomyUser.updateOne(
    { guildId, userId: toId },
    { $inc: { balance: amount } },
    { upsert: true }
  );
  await EconomyTx.create({ guildId, type: 'TRANSFER', fromId, toId, amount });
}

export async function deposit(guildId: string, userId: string, amount: number) {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  const out = await EconomyUser.updateOne(
    { guildId, userId, balance: { $gte: amount } },
    { $inc: { balance: -amount, bank: amount } }
  );
  if (out.modifiedCount === 0) throw new Error("Insufficient funds");
  await EconomyTx.create({ guildId, type: 'DEPOSIT', fromId: userId, toId: userId, amount });
}

export async function withdraw(guildId: string, userId: string, amount: number) {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  const out = await EconomyUser.updateOne(
    { guildId, userId, bank: { $gte: amount } },
    { $inc: { bank: -amount, balance: amount } }
  );
  if (out.modifiedCount === 0) throw new Error("Insufficient bank funds");
  await EconomyTx.create({ guildId, type: 'WITHDRAW', fromId: userId, toId: userId, amount });
}
