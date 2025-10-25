import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../../axiosApi';
import type { ApiComment, CommentMutation } from '../../types';

export const fetchComments = createAsyncThunk<ApiComment[], string>(
    'comments/fetchAll',
    async (recipeId) => {
        const { data } = await axiosApi.get<ApiComment[]>(`/comments/${recipeId}`);
        return data;
    },
);

export const createComment = createAsyncThunk<ApiComment, CommentMutation>(
    'comments/create',
    async (comment) => {
        const { data } = await axiosApi.post<ApiComment>('/comments', comment);
        return data;
    },
);

export const deleteComment = createAsyncThunk<void, string>(
    'comments/delete',
    async (id) => {
        await axiosApi.delete(`/comments/${id}`);
    },
);