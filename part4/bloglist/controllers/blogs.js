const blogsRouter = require("express").Router();
const Blog = require("../models/blog");
const middleware = require("../utils/middleware");

blogsRouter.get("/", async (request, response) => {
  const blogs = await Blog.find({}).populate("user", {
    username: 1,
    name: 1,
    id: 1,
  });
  response.json(blogs);
});

blogsRouter.post("/", middleware.userExtractor, async (request, response) => {
  const { title, author, url, likes } = request.body;
  const user = request.user;

  if (!title || !url) {
    return response.status(400).end();
  }

  const newBlog = new Blog({
    title,
    author,
    url,
    likes: likes ?? 0,
    user: user._id,
  });

  const savedBlog = await newBlog.save();
  await savedBlog.populate("user", { username: 1, name: 1 });
  user.blogs = user.blogs.concat(savedBlog._id);
  await user.save();
  response.status(201).json(savedBlog);
});

blogsRouter.delete(
  "/:id",
  middleware.userExtractor,
  async (request, response) => {
    const user = request.user;

    const blog = await Blog.findById(request.params.id);
    if (!blog) {
      return response.status(404).json({ error: "blog not found" });
    }

    if (!blog.user || blog.user.toString() !== user.id.toString()) {
      return response.status(403).json({ error: "permission denied" });
    }
    await Blog.findByIdAndDelete(blog.id);
    return response.status(204).end();
  }
);

blogsRouter.put("/:id", async (request, response) => {
  const { likes } = request.body;
  const blog = await Blog.findById(request.params.id);
  if (!blog) return response.status(404).end();
  if (likes !== undefined) blog.likes = likes;
  const updatedBlog = await blog.save();
  await updatedBlog.populate("user", { username: 1, name: 1 });
  return response.json(updatedBlog);
});

module.exports = blogsRouter;
