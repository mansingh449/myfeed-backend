import * as postsService from "../service/postsService.js";

export const getPosts = (req, res) => {
  res.json(postsService.getAllPosts());
};

export const createPost = (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Text required" });
  const newPost = postsService.createPost(text);
  res.json(newPost);
};

export const likePost = (req, res) => {
  const post = postsService.likePost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
};

export const dislikePost = (req, res) => {
  const post = postsService.dislikePost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
};

export const addComment = (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Comment text required" });

  const post = postsService.addComment(req.params.id, text);
  if (!post) return res.status(404).json({ error: "Post not found" });

  res.json(post);
};
