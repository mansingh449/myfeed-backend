import express from "express";
import * as postsController from "../controller/postsController.js";

const router = express.Router();

router.get("/", postsController.getPosts);
router.post("/", postsController.createPost);
router.post("/:id/like", postsController.likePost);
router.post("/:id/dislike", postsController.dislikePost);
router.post("/:id/comments", postsController.addComment);

export default router;
