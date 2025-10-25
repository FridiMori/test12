export interface LoginMutation {
    username: string;
    password: string;
    email: string;
}

export interface RegisterMutation {
    username: string;
    password: string;
    email: string;
    displayName?: string;
    avatar?: File | null;
}

export interface User {
    _id: string;
    email: string;
    password: string;
    username: string;
    avatar: string;
    token: string;
    displayName: string;
}
export interface ApiRecipe {
    _id: string;
    author: {
        _id: string;
        username: string;
        displayName?: string;
        avatar?: string;
    };
    title: string;
    recipe: string;
    image: string;
    createdAt: string;
}

export interface RecipeMutation {
    title: string;
    recipe: string;
    image: File | null;
}

export interface ApiComment {
    _id: string;
    user: {
        _id: string;
        username: string;
        displayName?: string;
        avatar?: string;
    };
    recipe: string;
    text: string;
    createdAt?: string;
}

export interface CommentMutation {
    recipe: string;
    text: string;
}

export interface ValidationError {
    errors: {
        [key: string]: {
            message: string;
            name: string;
        };
        message: string;
        name: string;
        _message: string;
    };
}

export interface GlobalError {
    error: string;
}