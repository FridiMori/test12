import mongoose, {model} from "mongoose";
import User from "./User";
import {Recipes} from "../types.db";
import Comment from "./Comment";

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
});

RecipeSchema.pre("deleteOne", { document: true, query: false }, async function (next) {
    const recipe = this as mongoose.Document & { _id: mongoose.Types.ObjectId };
    await Comment.deleteMany({ recipe: recipe._id }); next();
});


const Recipe = model<Recipes>("Recipe", RecipeSchema);

export default Recipe;
