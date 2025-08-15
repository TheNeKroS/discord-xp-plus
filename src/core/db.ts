import mongoose from "mongoose";

let connected = false;

export async function connectMongo(uri: string, dbName = "discordxp") {
  if (!uri) throw new Error("Mongo URI requerido");
  if (connected) return mongoose.connection;
  await mongoose.connect(uri, { dbName });
  connected = true;
  return mongoose.connection;
}
