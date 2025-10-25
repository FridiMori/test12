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