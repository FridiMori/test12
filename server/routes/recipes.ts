import express from "express";
import mongoose from "mongoose";
import { imagesUpload } from "../multer";
import Recipe from "../models/Recipe";
import auth from "../middleware/auth";
import { RequestWithUser } from "../types.db";

const recipesRouter = express.Router();

recipesRouter.get("/", async (req, res) => {
    try {
        const filter: Record<string, unknown> = {};

        if (req.query.author) {
            filter.author = req.query.author;
        }

        const recipes = await Recipe.find(filter)
            .populate("author", "username displayName avatar")
            .sort({ _id: -1 });

        res.send(recipes);
    } catch {
        res.sendStatus(500);
    }
});

recipesRouter.get("/my", auth, async (req, res) => {
    const userReq = req as RequestWithUser;
    try {
        const recipes = await Recipe.find({ author: userReq.user._id })
            .populate("author", "username displayName avatar")
            .sort({ _id: -1 });

        res.send(recipes);
    } catch {
        res.sendStatus(500);
    }
});

recipesRouter.get("/:id", async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id)
            .populate("author", "username displayName avatar");

        if (!recipe) {
            return res.status(404).send({ error: "Recipe not found" });
        }

        res.send(recipe);
    } catch {
        res.sendStatus(500);
    }
});

recipesRouter.post("/", auth, imagesUpload.single("image"), async (req, res) => {
    const userReq = req as RequestWithUser;
    try {
        const { title, recipe } = userReq.body;

        const newRecipe = await Recipe.create({
            author: userReq.user._id,
            title,
            recipe,
            image: userReq.file ? userReq.file.filename : null,
        });

        const populated = await newRecipe.populate("author", "username displayName avatar");
        res.status(201).send(populated);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).send({ error: error.message });
        }
        res.sendStatus(500);
    }
});

recipesRouter.put("/:id", auth, imagesUpload.single("image"), async (req, res) => {
    const userReq = req as RequestWithUser;
    try {
        const recipeDoc = await Recipe.findById(req.params.id);
        if (!recipeDoc) {
            return res.status(404).send({ error: "Recipe not found" });
        }

        if (recipeDoc.author.toString() !== userReq.user._id.toString()) {
            return res.status(403).send({ error: "You can only edit your own recipes" });
        }

        const { title, recipe } = userReq.body;

        recipeDoc.title = title;
        recipeDoc.recipe = recipe;

        if (userReq.file) {
            recipeDoc.image = userReq.file.filename;
        }

        await recipeDoc.save();
        const updated = await Recipe.findById(recipeDoc._id).populate("author", "username displayName avatar");

        res.send(updated);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).send({ error: error.message });
        }
        res.sendStatus(500);
    }
});

recipesRouter.delete("/:id", auth, async (req, res) => {
    const userReq = req as RequestWithUser;
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) {
            return res.status(404).send({ error: "Recipe not found" });
        }

        if (recipe.author.toString() !== userReq.user._id.toString()) {
            return res.status(403).send({ error: "You can only delete your own recipes" });
        }

        await recipe.deleteOne();

        res.send({ message: "Recipe deleted successfully" });
    } catch {
        res.sendStatus(500);
    }
});

export default recipesRouter;
