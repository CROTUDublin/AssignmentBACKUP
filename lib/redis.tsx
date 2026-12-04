//Strcuture of the database in task 5, got a redis cloud node sniipet to connect
 import "server-only";
import { createClient } from "redis";

const client = createClient({ url: process.env.REDIS_URL });

client.on("error", (err) => console.log("Redis Client Error", err));


let connection: Promise<unknown> | undefined;

async function getRedis() {
  connection ??= client.connect();
  await connection;
  return client;
}

export { getRedis };