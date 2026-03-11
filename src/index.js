import express from "express";
import postsRoutes from "./routes/posts.routes.js";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/v1/posts", postsRoutes);

// Default Route (Health Check)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Blogify API is running 🚀"
  });
});

// Server Port
const PORT = 3000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
