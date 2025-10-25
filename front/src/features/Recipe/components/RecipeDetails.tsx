import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { fetchRecipe, deleteRecipe } from '../recipesThunk';
import {
    selectCurrentRecipe,
    selectRecipesLoading,
    selectDeleteLoading,
} from '../recipesSlice';
import {
    Box,
    Typography,
    Stack,
    Button,
    CircularProgress,
    Card,
    CardMedia,
    CardContent,
    Divider,
    Avatar,
} from '@mui/material';
import { selectUser } from '../../User/usersSlice';
import CommentsSection from "../../Comment/components/CommentSection.tsx";

const RecipeDetails = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const recipe = useAppSelector(selectCurrentRecipe);
    const loading = useAppSelector(selectRecipesLoading);
    const deleteLoading = useAppSelector(selectDeleteLoading);
    const user = useAppSelector(selectUser);

    useEffect(() => {
        if (id) dispatch(fetchRecipe(id));
    }, [dispatch, id]);

    if (loading || !recipe) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress size={60} />
            </Box>
        );
    }

    const isAuthor = user && recipe.author._id === user._id;

    const handleDelete = async () => {
        if (id && isAuthor) {
            if (confirm('Are you sure you want to delete this recipe?')) {
                try {
                    await dispatch(deleteRecipe(id)).unwrap();
                    navigate('/');
                } catch (error) {
                    console.error('Failed to delete:', error);
                }
            }
        }
    };

    const handleEdit = () => {
        navigate(`/recipes/${id}/edit`);
    };

    const handleAuthorClick = () => {
        navigate(`/users/${recipe.author._id}`);
    };

    const avatarSrc = recipe.author.avatar ? `http://localhost:8000/${recipe.author.avatar}` : undefined;
    const authorName = recipe.author.displayName || recipe.author.username;

    return (
        <Box maxWidth={900} mx="auto" py={3}>
            <Card>
                {recipe.image && (
                    <CardMedia
                        component="img"
                        height="400"
                        image={`http://localhost:8000/${recipe.image}`}
                        alt={recipe.title}
                        sx={{ objectFit: 'cover' }}
                    />
                )}
                <CardContent>
                    <Stack spacing={3}>
                        <Box>
                            <Typography variant="h4" mb={2}>
                                {recipe.title}
                            </Typography>

                            <Box
                                onClick={handleAuthorClick}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1.5,
                                    cursor: 'pointer',
                                    width: 'fit-content',
                                    '&:hover': { opacity: 0.8 }
                                }}
                            >
                                <Avatar
                                    src={avatarSrc}
                                    alt={authorName}
                                    sx={{ width: 32, height: 32 }}
                                >
                                    {!avatarSrc && authorName.charAt(0).toUpperCase()}
                                </Avatar>
                                <Box>
                                    <Typography variant="body2" fontWeight={600}>
                                        {authorName}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {new Date(recipe.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        <Divider />

                        <Box>
                            <Typography variant="h6" mb={2} fontWeight="bold">
                                Recipe:
                            </Typography>
                            <Typography whiteSpace="pre-wrap" sx={{ lineHeight: 1.8 }}>
                                {recipe.recipe}
                            </Typography>
                        </Box>

                        {isAuthor && (
                            <>
                                <Divider />
                                <Stack direction="row" spacing={2} flexWrap="wrap">
                                    <Button
                                        variant="outlined"
                                        onClick={handleEdit}
                                        disabled={deleteLoading}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        onClick={handleDelete}
                                        disabled={deleteLoading}
                                    >
                                        {deleteLoading ? <CircularProgress size={24} /> : 'Delete'}
                                    </Button>
                                </Stack>
                            </>
                        )}

                        <Divider />
                        <CommentsSection recipeId={recipe._id}/>
                    </Stack>
                </CardContent>
            </Card>
        </Box>
    );
};

export default RecipeDetails;