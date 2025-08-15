import { LevelsModel } from "../models/levels.model";

export async function fetchLeaderboard(guildId: string, limit: number) {
  const rows = await LevelsModel.find({ guildID: guildId })
    .sort({ xp: -1, level: -1 })
    .limit(limit)
    .lean();
  return rows;
}

export async function computeLeaderboard(_client: any, leaderboard: any[], _fetchUsers=false) {
  return leaderboard.map((r, i) => ({
    position: i + 1,
    userID: r.userID,
    guildID: r.guildID,
    xp: r.xp,
    level: r.level
  }));
}
