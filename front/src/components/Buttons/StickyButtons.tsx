import type {FC} from 'react';
import { Fab, Box, Tooltip } from '@mui/material';
import { Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';


const StickyButtons: FC = () => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                zIndex: 1300,
            }}
        >
                <Tooltip title="add recipe" arrow>
                    <Fab
                        color="primary"
                        onClick={() => navigate('/recipes/new')}
                        size="medium"
                    >
                        <Add />
                    </Fab>
                </Tooltip>
        </Box>
    );
};

export default StickyButtons;
