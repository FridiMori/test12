import {Request} from "express";
import {HydratedDocument, Types} from "mongoose";

export interface UserFields {
    username: string;
    password: string;
    email: string;
    token: string;
    role: string;
    avatar?: string;
    displayName?: string;
    googleId?: string;
}

export interface RequestWithUser extends Request {
    user: HydratedDocument<UserFields>
}
