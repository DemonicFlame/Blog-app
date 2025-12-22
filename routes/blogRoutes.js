import express from "express";
import { auth } from "../middlewares/authMiddleware.js";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";

const router = express.Router();

router.post("/", auth, createBlog);
router.get("/", getAllBlogs);
router.get("/:id", getBlogById);
router.patch("/:id", auth, updateBlog);
router.delete("/:id", auth, deleteBlog);

export default router;
