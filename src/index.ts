import { connectMongo } from "./core/db";
import * as Levels from "./levels";
import * as Economy from "./economy";

class DiscordXp {
  static setURL(uri: string, dbName = "discordxp") {
    return connectMongo(uri, dbName);
  }

  static appendXp        = Levels.appendXp;
  static subtractXp      = Levels.subtractXp;
  static setXp           = Levels.setXp;
  static appendLevel     = Levels.appendLevel;
  static subtractLevel   = Levels.subtractLevel;
  static setLevel        = Levels.setLevel;
  static fetch           = Levels.fetch;
  static fetchLeaderboard= Levels.fetchLeaderboard;
  static computeLeaderboard = Levels.computeLeaderboard;
  static xpFor           = Levels.xpFor;
  static createRoleReward= Levels.createRoleReward;
  static deleteRoleReward= Levels.deleteRoleReward;
  static fetchRoleReward = Levels.fetchRoleReward;
  static cleanDatabase   = Levels.cleanDatabase;
  static deleteGuild     = Levels.deleteGuild;
  static createUser      = Levels.createUser;
  static deleteUser      = Levels.deleteUser;

  static Economy = Economy.Economy;
  static Work    = Economy.Work;
  static Shop    = Economy.Shop;
  static Savings = Economy.Savings;
  static EcoUtils= { getSettings: Economy.getSettings, ensureUser: Economy.ensureUser };
}

export default DiscordXp;

export { connectMongo } from "./core/db";
export * as levels from "./levels";
export * as economy from "./economy";
