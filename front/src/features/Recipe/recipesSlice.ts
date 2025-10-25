import { createSlice } from '@reduxjs/toolkit';
import {
    fetchRecipes,
    fetchMyRecipes,
    fetchRecipe,
    createRecipe,
    updateRecipe,
    deleteRecipe,
} from './recipesThunk';
import type { ApiRecipe } from '../../types';

interface RecipesState {
    items: ApiRecipe[];
    myRecipes: ApiRecipe[];
    current: ApiRecipe | null;
    loading: boolean;
    createLoading: boolean;
    updateLoading: boolean;
    deleteLoading: boolean;
}

const initialState: RecipesState = {
    items: [],
    myRecipes: [],
    current: null,
    loading: false,
    createLoading: false,
    updateLoading: false,
    deleteLoading: false,
};

const recipesSlice = createSlice({
    name: 'recipes',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchRecipes.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchRecipes.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.items = payload;
        });
        builder.addCase(fetchRecipes.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(fetchMyRecipes.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchMyRecipes.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.myRecipes = payload;
        });
        builder.addCase(fetchMyRecipes.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(fetchRecipe.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchRecipe.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.current = payload;
        });
        builder.addCase(fetchRecipe.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(createRecipe.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createRecipe.fulfilled, (state) => {
            state.createLoading = false;
        });
        builder.addCase(createRecipe.rejected, (state) => {
            state.createLoading = false;
        });

        builder.addCase(updateRecipe.pending, (state) => {
            state.updateLoading = true;
        });
        builder.addCase(updateRecipe.fulfilled, (state) => {
            state.updateLoading = false;
        });
        builder.addCase(updateRecipe.rejected, (state) => {
            state.updateLoading = false;
        });

        builder.addCase(deleteRecipe.pending, (state) => {
            state.deleteLoading = true;
        });
        builder.addCase(deleteRecipe.fulfilled, (state, { meta }) => {
            state.deleteLoading = false;
            state.items = state.items.filter(r => r._id !== meta.arg);
            state.myRecipes = state.myRecipes.filter(r => r._id !== meta.arg);
        });
        builder.addCase(deleteRecipe.rejected, (state) => {
            state.deleteLoading = false;
        });
    },
});

export const selectRecipes = (state: { recipes: RecipesState }) => state.recipes.items;
export const selectMyRecipes = (state: { recipes: RecipesState }) => state.recipes.myRecipes;
export const selectCurrentRecipe = (state: { recipes: RecipesState }) => state.recipes.current;
export const selectRecipesLoading = (state: { recipes: RecipesState }) => state.recipes.loading;
export const selectCreateLoading = (state: { recipes: RecipesState }) => state.recipes.createLoading;
export const selectUpdateLoading = (state: { recipes: RecipesState }) => state.recipes.updateLoading;
export const selectDeleteLoading = (state: { recipes: RecipesState }) => state.recipes.deleteLoading;

export const recipesReducer = recipesSlice.reducer;