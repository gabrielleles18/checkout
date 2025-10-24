import { emailExists, findUserByEmail, testUsers, User } from '../data/users';

export interface LoginResponse {
    success: boolean;
    user: {
        id: string;
        name: string;
        email: string;
    };
    token: string;
    message?: string;
}

export interface RegisterResponse {
    success: boolean;
    user: User;
    message: string;
}

export const fakeLogin = async (
    email: string,
    password: string
): Promise<LoginResponse> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = findUserByEmail(email);

    if (!user) {
        throw new Error('Usuário não encontrado');
    }

    if (user.password !== password) {
        throw new Error('Senha incorreta');
    }

    const token = `fake-jwt-${Date.now()}-${Math.random().toString(36)}`;

    return {
        success: true,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
        token,
        message: 'Login realizado com sucesso!',
    };
};

export const fakeRegister = async (userData: {
    name: string;
    email: string;
    password: string;
}): Promise<RegisterResponse> => {
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (emailExists(userData.email)) {
        throw new Error('Email já cadastrado');
    }


    const newUser: User = {
        id: `user-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        address: {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            neighborhood: '',
        },
        createdAt: new Date(),
    };

    testUsers.push(newUser);

    return {
        success: true,
        user: newUser,
        message: 'Conta criada com sucesso!',
    };
};

export const validateToken = async (token: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    return token.startsWith('fake-jwt-');
};

export const getUserByToken = async (token: string): Promise<User | null> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!validateToken(token)) {
        return null;
    }

    return testUsers[0] || null;
};

export const fakeLogout = async (
    token: string
): Promise<{ success: boolean }> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    return { success: true };
};
