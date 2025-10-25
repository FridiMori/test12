import mongoose, {model} from "mongoose";
import User from "./User";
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
    },
});

const Recipe = model<Recipes>("Recipe", RecipeSchema);

export default Recipe;
