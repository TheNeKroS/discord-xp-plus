import { Inventory } from "../models/inventory.model";
import { ShopItem } from "../models/shop-item.model";
import { EconomyUser } from "../models/economy-user.model";
import { EconomyTx } from "../models/tx.model";

export async function addItem(guildId: string, itemId: string, name: string, price: number, data: any = {}) {
  await ShopItem.updateOne(
    { guildId, itemId },
    { $set: { name, price, data } },
    { upsert: true }
  );
}

export async function listItems(guildId: string) {
  return ShopItem.find({ guildId }).sort({ name: 1 }).lean();
}

export async function buy(guildId: string, userId: string, itemId: string, qty = 1) {
  const item = await ShopItem.findOne({ guildId, itemId }, { price: 1 });
  if (!item) throw new Error("Item not found");
  const cost = item.price * qty;

  const out = await EconomyUser.updateOne(
    { guildId, userId, balance: { $gte: cost } },
    { $inc: { balance: -cost } }
  );
  if (out.modifiedCount === 0) throw new Error("Insufficient funds");

  await Inventory.updateOne(
    { guildId, userId, itemId },
    { $inc: { qty } },
    { upsert: true }
  );

  await EconomyTx.create({ guildId, type: 'BUY', fromId: userId, amount: cost, meta: { itemId, qty } });
  return { ok: true, spent: cost };
}

export async function inventory(guildId: string, userId: string) {
  return Inventory.aggregate([
    { $match: { guildId, userId } },
    { $lookup: {
        from: "shop_items",
        let: { itemId: "$itemId", g: "$guildId" },
        pipeline: [
          { $match: { $expr: { $and: [ { $eq: ["$itemId", "$$itemId"] }, { $eq: ["$guildId", "$$g"] } ] } } },
          { $project: { name: 1, price: 1, _id: 0 } }
        ],
        as: "item"
      }
    },
    { $unwind: "$item" },
    { $project: { _id: 0, itemId: 1, qty: 1, name: "$item.name" } },
    { $sort: { name: 1 } }
  ]);
}
