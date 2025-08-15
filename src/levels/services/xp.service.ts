import { LevelsModel } from "../models/levels.model";

export async function createUser(userId: string, guildId: string) {
  await LevelsModel.updateOne(
    { userID: userId, guildID: guildId },
    { $setOnInsert: { xp: 0, level: 0, lastUpdated: new Date() } },
    { upsert: true }
  );
}

export async function deleteUser(userId: string, guildId: string) {
  await LevelsModel.deleteOne({ userID: userId, guildID: guildId });
}

export async function appendXp(userId: string, guildId: string, amount: number) {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  await LevelsModel.updateOne(
    { userID: userId, guildID: guildId },
    { $inc: { xp: amount }, $setOnInsert: { level: 0, lastUpdated: new Date() } },
    { upsert: true }
  );
  return fetch(userId, guildId, false);
}

export async function subtractXp(userId: string, guildId: string, amount: number) {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  const res = await LevelsModel.updateOne(
    { userID: userId, guildID: guildId, xp: { $gte: amount } },
    { $inc: { xp: -amount } }
  );
  if (res.modifiedCount === 0) throw new Error("Insufficient XP");
  return fetch(userId, guildId, false);
}

export async function setXp(userId: string, guildId: string, amount: number) {
  if (amount < 0) throw new TypeError("amount must be >= 0");
  await LevelsModel.updateOne(
    { userID: userId, guildID: guildId },
    { $set: { xp: amount } },
    { upsert: true }
  );
  return fetch(userId, guildId, false);
}

export async function appendLevel(userId: string, guildId: string, amount: number) {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  await LevelsModel.updateOne(
    { userID: userId, guildID: guildId },
    { $inc: { level: amount }, $setOnInsert: { xp: 0, lastUpdated: new Date() } },
    { upsert: true }
  );
  return fetch(userId, guildId, false);
}

export async function subtractLevel(userId: string, guildId: string, amount: number) {
  if (amount <= 0) throw new TypeError("amount must be > 0");
  const res = await LevelsModel.updateOne(
    { userID: userId, guildID: guildId, level: { $gte: amount } },
    { $inc: { level: -amount } }
  );
  if (res.modifiedCount === 0) throw new Error("Insufficient level");
  return fetch(userId, guildId, false);
}

export async function setLevel(userId: string, guildId: string, amount: number) {
  if (amount < 0) throw new TypeError("amount must be >= 0");
  await LevelsModel.updateOne(
    { userID: userId, guildID: guildId },
    { $set: { level: amount } },
    { upsert: true }
  );
  return fetch(userId, guildId, false);
}

export function xpFor(targetLevel: number) {
  if (!Number.isFinite(targetLevel) || targetLevel < 0) throw new RangeError("level inválido");
  return Math.floor(5 * (targetLevel ** 2) + 50 * targetLevel + 100);
}

export async function fetch(userId: string, guildId: string, _fetchPosition: boolean) {
  const doc = await LevelsModel.findOne({ userID: userId, guildID: guildId }).lean();
  return doc || null;
}
