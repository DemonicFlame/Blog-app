import mongoose from "mongoose";

const clientOptions = {
  dbName: "blogApp",
};

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;
  const uri = process.env.MONGO_URI;
  await mongoose.connect(uri, clientOptions);
  isConnected = true;
}
