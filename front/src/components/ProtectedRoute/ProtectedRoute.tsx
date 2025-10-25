import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import { selectUser } from '../../features/User/usersSlice';
import type { ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
    const user = useAppSelector(selectUser);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;