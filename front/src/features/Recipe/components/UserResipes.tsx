import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { fetchRecipes } from '../recipesThunk';
import { selectRecipes, selectRecipesLoading } from '../recipesSlice';
import { selectUser } from '../../User/usersSlice';
import { CircularProgress, Stack, Typography, Box, Grid, Button, Avatar } from '@mui/material';
import RecipeItem from './RecipeItem';
import { Add } from '@mui/icons-material';

const UserRecipes = () => {
    const { userId } = useParams<{ userId: string }>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const recipes = useAppSelector(selectRecipes);
    const loading = useAppSelector(selectRecipesLoading);
    const currentUser = useAppSelector(selectUser);

    const isOwnProfile = currentUser && userId === currentUser._id;
    const authorInfo = recipes.length > 0 ? recipes[0].author : null;

    useEffect(() => {
        if (userId) {
            dispatch(fetchRecipes(userId));
        }
    }, [dispatch, userId]);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress size={60} />
            </Box>
        );
    }

    const authorName = authorInfo?.displayName || authorInfo?.username || 'User';
    const avatarSrc = authorInfo?.avatar ? `http://localhost:8000/${authorInfo.avatar}` : undefined;

    return (
        <Stack spacing={3} py={3}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box display="flex" alignItems="center" gap={2}>
                    <Avatar
                        src={avatarSrc}
                        alt={authorName}
                        sx={{ width: 56, height: 56 }}
                    >
                        {!avatarSrc && authorName.charAt(0).toUpperCase()}
                    </Avatar>
                    <Typography variant="h4">
                        {isOwnProfile ? 'My recipes' : `${authorName}'s recipes`}
                    </Typography>
                </Box>
                {isOwnProfile && (
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/recipes/new')}
                    >
                        Add recipe
                    </Button>
                )}
            </Box>

            {recipes.length === 0 ? (
                <Box textAlign="center" py={8}>
                    <Typography variant="h5" color="text.secondary">
                        {isOwnProfile ? "You haven't created any recipes yet" : "This user hasn't created any recipes yet"}
                    </Typography>
                    {isOwnProfile && (
                        <Typography variant="body1" color="text.secondary" mt={2}>
                            Create your first recipe!
                        </Typography>
                    )}
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {recipes.map((recipe) => (
                        <Grid item xs={12} sm={6} md={4} key={recipe._id} {...({} as any)}>
                            <RecipeItem recipe={recipe} />
                        </Grid>
                    ))}
                </Grid>
            )}
        </Stack>
    );
};

export default UserRecipes;