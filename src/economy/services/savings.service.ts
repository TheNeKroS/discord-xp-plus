import { EconomyUser } from "../models/economy-user.model";
import { Savings } from "../models/savings.model";
import { EconomyTx } from "../models/tx.model";
import { getSettings } from "../utils/settings.util";

const YEAR_SECS = 365 * 24 * 3600;

export async function ensureAccount(guildId: string, userId: string) {
  const s = await getSettings(guildId);
  await Savings.updateOne(
    { guildId, userId },
    { $setOnInsert: { apy: s.defaultAPY, lastAccruedAt: new Date() } },
    { upsert: true }
  );
}

export async function setAPY(guildId: string, userId: string, apy: number) {
  await ensureAccount(guildId, userId);
  await Savings.updateOne({ guildId, userId }, { $set: { apy } });
}

export async function accrueIfDue(guildId: string, userId: string) {
  const s = await getSettings(guildId);
  await ensureAccount(guildId, userId);

  const acc = await Savings.findOne({ guildId, userId }, { apy: 1, lastAccruedAt: 1 });
  if (!acc) return { accrued: 0 };

  const now = new Date();
  const elapsedSec = Math.floor((now.getTime() - acc.lastAccruedAt.getTime()) / 1000);
  if (elapsedSec < s.interestIntervalSec) return { accrued: 0 };

  const user = await EconomyUser.findOne({ guildId, userId }, { bank: 1 });
  const bank = user?.bank ?? 0;
  const interest = Math.floor(bank * (acc.apy * (elapsedSec / YEAR_SECS)));

  await Savings.updateOne({ guildId, userId }, { $set: { lastAccruedAt: now } });
  if (interest <= 0) return { accrued: 0 };

  await EconomyUser.updateOne({ guildId, userId }, { $inc: { bank: interest } });
  await EconomyTx.create({ guildId, type: 'INTEREST', toId: userId, amount: interest, meta: { elapsedSec } });

  return { accrued: interest };
}

export async function accrueForAllDue(guildId: string) {
  const users = await EconomyUser.find({ guildId }, { userId: 1, _id: 0 }).lean();
  let total = 0;
  for (const u of users) {
    const { accrued } = await accrueIfDue(guildId, u.userId);
    total += accrued;
  }
  return total;
}
