import { EconomySettings } from "../models/settings.model";
import { EconomyUser } from "../models/economy-user.model";

export async function getSettings(guildId: string) {
  const s = await EconomySettings.findOneAndUpdate(
    { guildId },
    { $setOnInsert: {} },
    { upsert: true, new: true }
  );
  return s!;
}

export async function ensureUser(guildId: string, userId: string) {
  await EconomyUser.updateOne(
    { guildId, userId },
    { $setOnInsert: { balance: 0, bank: 0 } },
    { upsert: true }
  );
}
