import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { env } from "./env";

export let dbReady = false;
let memoryServer: MongoMemoryServer | null = null;

export async function connectDb(): Promise<void> {
  mongoose.set("strictQuery", true);

  if (env.MONGODB_URI) {
    try {
      await mongoose.connect(env.MONGODB_URI);
      dbReady = true;
      console.log("Connected to MongoDB");
      return;
    } catch (error) {
      if (env.NODE_ENV === "production") {
        throw error;
      }
      console.warn("Failed to connect to configured MongoDB URI. Running without DB connection in development.");
      return;
    }
  }

  if (env.NODE_ENV !== "production") {
    if (!env.USE_IN_MEMORY_DB) {
      console.warn("No MONGODB_URI found. Running without DB connection in development.");
      return;
    }

    try {
      memoryServer = await MongoMemoryServer.create();
      const uri = memoryServer.getUri();
      await mongoose.connect(uri);
      dbReady = true;
      console.log("Connected to in-memory MongoDB for local development");
      return;
    } catch {
      console.warn("Failed to start in-memory MongoDB. Running without DB connection in development.");
      return;
    }

    return;
  }

  throw new Error("MONGODB_URI is required in production.");
}

export async function disconnectDb(): Promise<void> {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
  dbReady = false;
}
