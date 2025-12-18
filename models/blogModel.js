import mongoose from "mongoose";
import { connectDB } from "../config/db";

await connectDB();

const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  category: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date,
});

export default mongoose.models.Blog || mongoose.model("Blog", blogSchema);
