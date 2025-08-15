import { EconomyUser } from "../models/economy-user.model";
import { EconomyTx } from "../models/tx.model";
import { getSettings } from "../utils/settings.util";
import { Cooldown } from "../models/cooldown.model";

export async function work(guildId: string, userId: string, opts?: { min?: number; max?: number; reason?: string }) {
  const s = await getSettings(guildId);
  const now = Date.now();
  const cd = await Cooldown.findOne({ guildId, userId, action: 'work' });
  const readyAtMs = cd?.readyAt?.getTime() ?? 0;
  if (now < readyAtMs) {
    return { ok: false as const, retryAfter: Math.ceil((readyAtMs - now)/1000) };
  }

  const min = Math.max(5, opts?.min ?? 20);
  const max = Math.max(min, opts?.max ?? 50);
  const amount = Math.floor(Math.random() * (max - min + 1)) + min;

  await EconomyUser.updateOne({ guildId, userId }, { $inc: { balance: amount } }, { upsert: true });
  await EconomyTx.create({ guildId, type: 'WORK', toId: userId, amount, meta: { reason: opts?.reason || 'work' } });

  const readyAt = new Date(Date.now() + s.workCooldownSec * 1000);
  await Cooldown.updateOne(
    { guildId, userId, action: 'work' },
    { $set: { readyAt } },
    { upsert: true }
  );

  return { ok: true as const, amount };
}
