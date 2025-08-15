import { LevelsModel } from "../models/levels.model";

export async function cleanDatabase(_client: any, _guildId: string) {
  return { ok: true };
}

export async function deleteGuild(guildId: string) {
  await LevelsModel.deleteMany({ guildID: guildId });
}

export async function createUser(userId: string, guildId: string) {
  await LevelsModel.updateOne(
    { userID: userId, guildID: guildId },
    { $setOnInsert: { xp: 0, level: 0 } },
    { upsert: true }
  );
}

export async function deleteUser(userId: string, guildId: string) {
  await LevelsModel.deleteOne({ userID: userId, guildID: guildId });
}
