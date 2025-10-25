import { createSlice } from '@reduxjs/toolkit';
import { fetchComments, createComment, deleteComment } from './commentsThunk';
import type { ApiComment } from '../../types';

interface CommentsState {
    items: ApiComment[];
    loading: boolean;
    createLoading: boolean;
    deleteLoading: boolean;
}

const initialState: CommentsState = {
    items: [],
    loading: false,
    createLoading: false,
    deleteLoading: false,
};

const commentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {
        clearComments: (state) => {
            state.items = [];
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchComments.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchComments.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.items = payload;
        });
        builder.addCase(fetchComments.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(createComment.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createComment.fulfilled, (state, { payload }) => {
            state.createLoading = false;
            state.items = [payload, ...state.items];
        });
        builder.addCase(createComment.rejected, (state) => {
            state.createLoading = false;
        });

        builder.addCase(deleteComment.pending, (state) => {
            state.deleteLoading = true;
        });
        builder.addCase(deleteComment.fulfilled, (state, { meta }) => {
            state.deleteLoading = false;
            state.items = state.items.filter(c => c._id !== meta.arg);
        });
        builder.addCase(deleteComment.rejected, (state) => {
            state.deleteLoading = false;
        });
    },
});

export const { clearComments } = commentsSlice.actions;

export const selectComments = (state: { comments: CommentsState }) => state.comments.items;
export const selectCommentsLoading = (state: { comments: CommentsState }) => state.comments.loading;
export const selectCreateCommentLoading = (state: { comments: CommentsState }) => state.comments.createLoading;
export const selectDeleteCommentLoading = (state: { comments: CommentsState }) => state.comments.deleteLoading;

export const commentsReducer = commentsSlice.reducer;