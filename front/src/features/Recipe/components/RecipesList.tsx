import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { fetchRecipes } from '../recipesThunk';
import { selectRecipes, selectRecipesLoading } from '../recipesSlice';
import { Grid, CircularProgress, Box, Typography } from '@mui/material';
import RecipeItem from './RecipeItem';

const RecipesList = () => {
    const dispatch = useAppDispatch();
    const recipes = useAppSelector(selectRecipes);
    const loading = useAppSelector(selectRecipesLoading);

    useEffect(() => {
        dispatch(fetchRecipes(undefined));
    }, [dispatch]);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress size={60} />
            </Box>
        );
    }

    if (recipes.length === 0) {
        return (
            <Box textAlign="center" py={8}>
                <Typography variant="h5" color="text.secondary">
                    No recipes found
                </Typography>
                <Typography variant="body1" color="text.secondary" mt={2}>
                    Be the first to add a recipe!
                </Typography>
            </Box>
        );
    }

    return (
        <Box py={3}>
            <Typography variant="h4" mb={3}>
                All Recipes
            </Typography>
            <Grid container spacing={3} alignItems="stretch">
                {recipes.map(recipe => (
                    <Grid item xs={12} sm={6} md={4} key={recipe._id} {...({} as any)}>
                        <RecipeItem recipe={recipe} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default RecipesList;