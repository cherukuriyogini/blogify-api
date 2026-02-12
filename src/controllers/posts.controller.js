// src/controllers/posts.controller.js

// Example: If you're using a service
// import * as postService from "../services/posts.service.js";

// If you're directly accessing data, adjust accordingly.

export const getAllPosts = async (req, res) => {
  try {
    // Replace this with your actual data fetching logic
    const posts = await postService.getAllPosts();

    return res.status(200).json({
      success: true,
      data: posts
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch posts"
    });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    // Replace with your actual service call
    const post = await postService.getPostById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch post"
    });
  }
};
