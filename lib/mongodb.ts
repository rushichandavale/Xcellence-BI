import mongoose from "mongoose";

declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
}

if (!global._mongooseCache) {
  global._mongooseCache = { conn: null, promise: null };
}

async function dbConnect(): Promise<typeof mongoose> {
  const uri = process.env.DATABASE_URL;

  // Validate at runtime (not module load) so build succeeds without .env.local
  if (!uri) {
    throw new Error(
      "Please define the DATABASE_URL environment variable in .env.local"
    );
  }

  if (global._mongooseCache.conn) {
    return global._mongooseCache.conn;
  }

  if (!global._mongooseCache.promise) {
    global._mongooseCache.promise = mongoose
      .connect(uri, { bufferCommands: false })
      .then((m) => m);
  }

  try {
    global._mongooseCache.conn = await global._mongooseCache.promise;
  } catch (e) {
    global._mongooseCache.promise = null;
    throw e;
  }

  return global._mongooseCache.conn;
}

export default dbConnect;
