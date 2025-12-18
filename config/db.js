import mongoose from "mongoose";

uri = process.env.MONGO_URI;
clientOptions = {
  dbName: "blogApp",
};

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(uri, clientOptions);
  isConnected = true;
}
