import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../../axiosApi';
import type { ApiRecipe, RecipeMutation } from '../../types';

export const fetchRecipes = createAsyncThunk<ApiRecipe[], string | undefined>(
    'recipes/fetchAll',
    async (authorId) => {
        const url = authorId ? `/recipes?author=${authorId}` : '/recipes';
        const { data } = await axiosApi.get<ApiRecipe[]>(url);
        return data;
    },
);

export const fetchMyRecipes = createAsyncThunk<ApiRecipe[]>(
    'recipes/fetchMy',
    async () => {
        const { data } = await axiosApi.get<ApiRecipe[]>('/recipes/my');
        return data;
    },
);

export const fetchRecipe = createAsyncThunk<ApiRecipe, string>(
    'recipes/fetchOne',
    async (id) => {
        const { data } = await axiosApi.get<ApiRecipe>(`/recipes/${id}`);
        return data;
    },
);

export const createRecipe = createAsyncThunk<ApiRecipe, RecipeMutation>(
    'recipes/create',
    async (recipe) => {
        const formData = new FormData();
        formData.append('title', recipe.title);
        formData.append('recipe', recipe.recipe);
        if (recipe.image) {
            formData.append('image', recipe.image);
        }
        const { data } = await axiosApi.post<ApiRecipe>('/recipes', formData);
        return data;
    },
);

export const updateRecipe = createAsyncThunk<ApiRecipe, { id: string; recipe: RecipeMutation }>(
    'recipes/update',
    async ({ id, recipe }) => {
        const formData = new FormData();
        formData.append('title', recipe.title);
        formData.append('recipe', recipe.recipe);
        if (recipe.image) {
            formData.append('image', recipe.image);
        }
        const { data } = await axiosApi.put<ApiRecipe>(`/recipes/${id}`, formData);
        return data;
    },
);

export const deleteRecipe = createAsyncThunk<void, string>(
    'recipes/delete',
    async (id) => {
        await axiosApi.delete(`/recipes/${id}`);
    },
);