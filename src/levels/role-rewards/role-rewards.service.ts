import { RewardsModel } from "../models/rewards.model";

export async function createRoleReward(guildId: string, level: number, roleId: string) {
  await RewardsModel.updateOne(
    { guildId, level },
    { $set: { roleId } },
    { upsert: true }
  );
}

export async function deleteRoleReward(guildId: string, level: number) {
  await RewardsModel.deleteOne({ guildId, level });
}

export async function fetchRoleReward(guildId: string, level: number) {
  return RewardsModel.findOne({ guildId, level }).lean();
}
