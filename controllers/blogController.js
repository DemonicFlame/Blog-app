import Blog from "../models/Blog.js";

export const createBlog = async (req, res, next) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, content, and category are required",
      });
    }

    const newBlog = new Blog({
      title,
      content,
      category,
      author: req.user._id,
    });
    const savedBlog = await newBlog.save();

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog: savedBlog,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllBlogs = async (req, res, next) => {
  try {
  } catch (error) {
    next(error);
  }
};

export const getBlogById = async (req, res, next) => {
  try {
  } catch (error) {
    next(error);
  }
};

export const updateBlog = async (req, res, next) => {
  try {
  } catch (error) {
    next(error);
  }
};

export const deleteBlog = async (req, res, next) => {
  try {
  } catch (error) {
    next(error);
  }
};
