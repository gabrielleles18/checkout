import { useAuth as useAuthContext } from '@/contexts/AuthContext';

export const useAuth = () => {
    const auth = useAuthContext();

    const hasPermission = (permission: string): boolean => {
        return auth.isAuthenticated;
    };

    const getUserData = () => {
        if (!auth.user) {
            return null;
        }

        return {
            id: auth.user.id,
            name: auth.user.name,
            email: auth.user.email,
        };
    };

    const isUser = (userId: string): boolean => {
        return auth.user?.id === userId;
    };

    const logoutWithConfirmation = () => {
        if (window.confirm('Tem certeza que deseja sair?')) {
            auth.logout();
        }
    };

    return {
        ...auth,
        hasPermission,
        getUserData,
        isUser,
        logoutWithConfirmation,
    };
};
