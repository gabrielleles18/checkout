'use client';

import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from 'react';

interface User {
    id: string;
    name: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    logout: () => void;
    isAuthenticated: boolean;
    updateAuthData: (userData: User, authToken: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const USER_KEY = 'checkout_user';
    const TOKEN_KEY = 'checkout_token';

    useEffect(() => {
        const loadStoredAuth = () => {
            try {
                const storedUser = localStorage.getItem(USER_KEY);
                const storedToken = localStorage.getItem(TOKEN_KEY);

                if (storedUser && storedToken) {
                    setUser(JSON.parse(storedUser));
                    setToken(storedToken);
                }
            } catch (error) {
                console.error('Erro ao carregar dados de autenticação:', error);
                localStorage.removeItem(USER_KEY);
                localStorage.removeItem(TOKEN_KEY);
            } finally {
                setIsLoading(false);
            }
        };

        loadStoredAuth();
    }, []);

    const saveAuthData = (userData: User, authToken: string) => {
        try {
            localStorage.setItem(USER_KEY, JSON.stringify(userData));
            localStorage.setItem(TOKEN_KEY, authToken);
        } catch (error) {
            console.error('Erro ao salvar dados de autenticação:', error);
        }
    };

    const clearAuthData = () => {
        try {
            localStorage.removeItem(USER_KEY);
            localStorage.removeItem(TOKEN_KEY);
        } catch (error) {
            console.error('Erro ao limpar dados de autenticação:', error);
        }
    };

    const updateAuthData = (userData: User, authToken: string) => {
        setUser(userData);
        setToken(authToken);
        saveAuthData(userData, authToken);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        clearAuthData();
    };

    const isAuthenticated = !!user && !!token;

    const value: AuthContextType = {
        user,
        token,
        isLoading,
        logout,
        isAuthenticated,
        updateAuthData,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return context;
};
