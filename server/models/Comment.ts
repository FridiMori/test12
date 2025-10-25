import mongoose from "mongoose";
import {Comment} from "../types.db";
import User from "./User";

const Schema = mongoose.Schema;

const CommentSchema = new mongoose.Schema<Comment>({
    user: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User",
        validate: {
            validator: async (value: mongoose.Types.ObjectId) => {
                const user = await User.findById(value);
                return Boolean(user);
            },
            message: 'User not found',
        }
    },
    recipe: {
        type: Schema.Types.ObjectId,
        required: true
    },
    text: {
        type: String,
        required: true
    },
});

const Comment = mongoose.model('Comment', CommentSchema);
export default Comment;