import mongoose, {model} from "mongoose";
import User from "./User";
import Comment from "./Comment";
import {Recipes} from "../types.db";

const Schema = mongoose.Schema;

const RecipeSchema = new Schema<Recipes>({
    author: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        validate: {
            validator: async (value: mongoose.Types.ObjectId) => {
                const user = await User.findById(value);
                return Boolean(user);
            },
            message: 'User not found',
        }
    },
    title:{
        type: String,
        required: true,
    },
    image:{
        type: String,
        required: true,
    },
    recipe:{
        type: String,
        required: true,
    },
    comment:{
        type: Schema.Types.ObjectId,
        ref: "Comment",
        validate: {
            validator: async (value: mongoose.Types.ObjectId | null) => {
                if (!value) return true;
                const comment = await Comment.findById(value);
                return Boolean(comment);
            },
            message: "Comment not found",
        },
    },
});

const Recipe = model<Recipes>("Recipe", RecipeSchema);

export default Recipe;
