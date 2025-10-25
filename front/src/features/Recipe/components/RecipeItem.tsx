import { Card, CardMedia, CardContent, Typography, Stack, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { ApiRecipe } from '../../../types';

interface Props {
    recipe: ApiRecipe;
}

const RecipeItem = ({ recipe }: Props) => {
    const navigate = useNavigate();

    const handleAuthorClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigate(`/users/${recipe.author._id}`);
    };

    return (
        <Card
            onClick={() => navigate(`/recipes/${recipe._id}`)}
            sx={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', height: '100%', '&:hover': { boxShadow: 4 } }}
        >
            {recipe.image && (
                <CardMedia
                    component="img"
                    sx={{ height: 200, objectFit: 'cover' }}
                    image={`http://localhost:8000/${recipe.image}`}
                    alt={recipe.title}
                />
            )}
            <CardContent sx={{ flex: 1 }}>
                <Stack spacing={1}>
                    <Typography variant="h6" noWrap>
                        {recipe.title}
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                        }}
                    >
                        {recipe.recipe}
                    </Typography>

                    <Box
                        onClick={handleAuthorClick}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            mt: 'auto',
                            pt: 1,
                            '&:hover': { textDecoration: 'underline' }
                        }}
                    >
                        <Typography variant="caption" color="primary">
                            By: {recipe.author.displayName || recipe.author.username}
                        </Typography>
                    </Box>

                    <Typography variant="caption" color="text.secondary">
                        {new Date(recipe.createdAt).toLocaleDateString()}
                    </Typography>
                </Stack>
            </CardContent>
        </Card>
    );
};

export default RecipeItem;