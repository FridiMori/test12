import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { createRecipe, updateRecipe, fetchRecipe } from '../recipesThunk';
import { selectCreateLoading, selectUpdateLoading, selectCurrentRecipe, selectRecipesLoading } from '../recipesSlice';
import {
    Box,
    TextField,
    Button,
    Stack,
    Typography,
    Card,
    CardContent,
    CircularProgress,
} from '@mui/material';

const RecipeForm = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const createLoading = useAppSelector(selectCreateLoading);
    const updateLoading = useAppSelector(selectUpdateLoading);
    const currentRecipe = useAppSelector(selectCurrentRecipe);
    const loadingRecipe = useAppSelector(selectRecipesLoading);

    const isEditMode = Boolean(id);
    const loading = isEditMode ? updateLoading : createLoading;

    const [title, setTitle] = useState('');
    const [recipe, setRecipe] = useState('');
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>('');
    const [errors, setErrors] = useState({
        title: false,
        recipe: false,
        image: false,
    });

    useEffect(() => {
        if (isEditMode && id) {
            dispatch(fetchRecipe(id));
        }
    }, [dispatch, id, isEditMode]);

    useEffect(() => {
        if (isEditMode && currentRecipe && currentRecipe._id === id) {
            setTitle(currentRecipe.title);
            setRecipe(currentRecipe.recipe);
            if (currentRecipe.image) {
                setImagePreview(`http://localhost:8000/${currentRecipe.image}`);
            }
        }
    }, [currentRecipe, id, isEditMode]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
            setErrors((prev) => ({ ...prev, image: false }));
        }
    };

    const validateForm = () => {
        const newErrors = {
            title: !title.trim(),
            recipe: !recipe.trim(),
            image: !isEditMode && !image && !imagePreview,
        };
        setErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        const recipeData = { title, recipe, image };

        try {
            if (isEditMode && id) {
                await dispatch(updateRecipe({ id, recipe: recipeData })).unwrap();
                navigate(`/recipes/${id}`);
            } else {
                await dispatch(createRecipe(recipeData)).unwrap();
                navigate('/');
            }
        } catch (error) {
            console.error('Failed to save recipe:', error);
        }
    };

    if (isEditMode && loadingRecipe) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress size={60} />
            </Box>
        );
    }

    return (
        <Box maxWidth={800} mx="auto" py={3}>
            <Card>
                <CardContent>
                    <Typography variant="h4" mb={3}>
                        {isEditMode ? 'Edit recipe' : 'Create new recipe'}
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        <Stack spacing={3}>
                            <TextField
                                label="Recipe title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                fullWidth
                                error={errors.title}
                                helperText={errors.title ? 'Title is required' : ''}
                            />

                            <TextField
                                label="Recipe description"
                                value={recipe}
                                onChange={(e) => setRecipe(e.target.value)}
                                required
                                multiline
                                rows={8}
                                fullWidth
                                error={errors.recipe}
                                helperText={errors.recipe ? 'Description is required' : ''}
                            />

                            <Box>
                                <Button variant="outlined" component="label">
                                    {isEditMode ? 'Change image' : 'Upload image'}
                                    <input
                                        type="file"
                                        hidden
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                </Button>
                                {errors.image && (
                                    <Typography color="error" variant="body2" mt={1}>
                                        Image is required
                                    </Typography>
                                )}
                                {imagePreview && (
                                    <Box mt={2}>
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            style={{ maxWidth: '100%', maxHeight: 300, borderRadius: 8 }}
                                        />
                                    </Box>
                                )}
                            </Box>

                            <Stack direction="row" spacing={2}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={loading}
                                    fullWidth
                                >
                                    {loading ? <CircularProgress size={24} /> : (isEditMode ? 'Update' : 'Create')}
                                </Button>
                                <Button
                                    variant="outlined"
                                    onClick={() => navigate(isEditMode ? `/recipes/${id}` : '/')}
                                    disabled={loading}
                                    fullWidth
                                >
                                    Cancel
                                </Button>
                            </Stack>
                        </Stack>
                    </form>
                </CardContent>
            </Card>
        </Box>
    );
};

export default RecipeForm;
