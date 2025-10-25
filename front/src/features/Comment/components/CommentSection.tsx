import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { fetchComments, createComment, deleteComment } from '../commentsThunk';
import { clearComments, selectComments, selectCommentsLoading, selectCreateCommentLoading } from '../commentsSlice';
import { selectUser } from '../../User/usersSlice';
import {
    Box,
    Typography,
    TextField,
    Button,
    Stack,
    CircularProgress,
    Avatar,
    IconButton,
    Alert,
} from '@mui/material';
import { Delete } from '@mui/icons-material';
import type { FC } from 'react';

interface Props {
    recipeId: string;
}

const CommentsSection: FC<Props> = ({ recipeId }) => {
    const dispatch = useAppDispatch();
    const comments = useAppSelector(selectComments);
    const loading = useAppSelector(selectCommentsLoading);
    const createLoading = useAppSelector(selectCreateCommentLoading);
    const user = useAppSelector(selectUser);

    const [commentText, setCommentText] = useState('');

    useEffect(() => {
        dispatch(fetchComments(recipeId));
        return () => {
            dispatch(clearComments());
        };
    }, [dispatch, recipeId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        try {
            await dispatch(createComment({ recipe: recipeId, text: commentText })).unwrap();
            setCommentText('');
        } catch (error) {
            console.error('Failed to create comment:', error);
        }
    };

    const handleDelete = async (commentId: string) => {
        if (confirm('Are you sure you want to delete this comment?')) {
            try {
                await dispatch(deleteComment(commentId)).unwrap();
            } catch (error) {
                console.error('Failed to delete comment:', error);
            }
        }
    };

    return (
        <Box>
            <Typography variant="h6" mb={2} fontWeight="bold">
                Comments ({comments.length})
            </Typography>

            {user ? (
                <Box component="form" onSubmit={handleSubmit} mb={3}>
                    <Stack spacing={2}>
                        <TextField
                            multiline
                            rows={3}
                            placeholder="Write a comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            disabled={createLoading}
                            fullWidth
                        />
                        <Box display="flex" justifyContent="flex-end">
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={createLoading || !commentText.trim()}
                            >
                                {createLoading ? <CircularProgress size={24} /> : 'Post comment'}
                            </Button>
                        </Box>
                    </Stack>
                </Box>
            ) : (
                <Alert severity="info" sx={{ mb: 3 }}>
                    Please log in to leave a comment
                </Alert>
            )}

            {loading ? (
                <Box display="flex" justifyContent="center" py={3}>
                    <CircularProgress />
                </Box>
            ) : comments.length === 0 ? (
                <Typography variant="body2" color="text.secondary" textAlign="center" py={3}>
                    No comments yet. Be the first to comment!
                </Typography>
            ) : (
                <Stack spacing={2}>
                    {comments.map((comment) => {
                        const isCommentAuthor = user && comment.user._id === user._id;
                        const avatarSrc = comment.user.avatar ? `http://localhost:8000/${comment.user.avatar}` : undefined;
                        const userName = comment.user.displayName || comment.user.username;

                        return (
                            <Box
                                key={comment._id}
                                sx={{
                                    p: 2,
                                    borderRadius: 1,
                                    bgcolor: 'background.default',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                }}
                            >
                                <Stack direction="row" spacing={2}>
                                    <Avatar
                                        src={avatarSrc}
                                        alt={userName}
                                        sx={{ width: 40, height: 40 }}
                                    >
                                        {!avatarSrc && userName.charAt(0).toUpperCase()}
                                    </Avatar>
                                    <Box flex={1}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="start">
                                            <Box>
                                                <Typography variant="subtitle2" fontWeight={600}>
                                                    {userName}
                                                </Typography>
                                                {comment.createdAt && (
                                                    <Typography variant="caption" color="text.secondary">
                                                        {new Date(comment.createdAt).toLocaleString()}
                                                    </Typography>
                                                )}
                                            </Box>
                                            {isCommentAuthor && (
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => handleDelete(comment._id)}
                                                >
                                                    <Delete fontSize="small" />
                                                </IconButton>
                                            )}
                                        </Stack>
                                        <Typography variant="body2" mt={1}>
                                            {comment.text}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Box>
                        );
                    })}
                </Stack>
            )}
        </Box>
    );
};

export default CommentsSection;