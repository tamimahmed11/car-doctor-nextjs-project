import { MongoClient, ServerApiVersion } from "mongodb";
let db;
let client;

export const connectDB = async () => {
  if (db) return db;

  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is not configured");
    }

    client = client || new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });

    await client.connect();
    db = client.db("car-doctor");

    return db;
  } catch (error) {
    console.log({ error });
    throw error;
  }
};
