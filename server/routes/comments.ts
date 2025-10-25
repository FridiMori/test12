import express from "express";
import mongoose from "mongoose";
import auth from "../middleware/auth";
import Comment from "../models/Comment";
import Recipe from "../models/Recipe";
import { RequestWithUser } from "../types.db";

const commentsRouter = express.Router();

commentsRouter.get("/:recipeId", async (req, res) => {
    try {
        const comments = await Comment.find({ recipe: req.params.recipeId })
            .populate("user", "username displayName avatar")
            .sort({ _id: -1 });

        res.send(comments);
    } catch {
        res.sendStatus(500);
    }
});

commentsRouter.post("/", auth, async (req, res) => {
    const userReq = req as RequestWithUser;
    try {
        const { recipe, text } = req.body;

        if (!recipe || !text) {
            return res.status(400).send({ error: "Recipe and text are required" });
        }

        const recipeDoc = await Recipe.findById(recipe);
        if (!recipeDoc) {
            return res.status(404).send({ error: "Recipe not found" });
        }

        const comment = await Comment.create({
            user: userReq.user._id,
            recipe,
            text,
        });

        const populated = await comment.populate("user", "username displayName avatar");
        res.status(201).send(populated);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).send({ error: error.message });
        }
        res.sendStatus(500);
    }
});

commentsRouter.delete("/:id", auth, async (req, res) => {
    const userReq = req as RequestWithUser;
    try {
        const comment = await Comment.findById(req.params.id);
        if (!comment) {
            return res.status(404).send({ error: "Comment not found" });
        }

        const recipe = await Recipe.findById(comment.recipe);
        if (!recipe) {
            return res.status(404).send({ error: "Recipe not found" });
        }

        const isAuthorOfComment = comment.user.toString() === userReq.user._id.toString();
        const isAuthorOfRecipe = recipe.author.toString() === userReq.user._id.toString();

        if (!isAuthorOfComment && !isAuthorOfRecipe) {
            return res.status(403).send({ error: "You can only delete your own comment or comments on your recipe" });
        }

        await Comment.findByIdAndDelete(comment._id);
        res.send({ message: "Comment deleted successfully" });
    } catch {
        res.sendStatus(500);
    }
});

export default commentsRouter;
