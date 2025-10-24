export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string;
        neighborhood: string;
    };
    createdAt: Date;
}

export const testUsers: User[] = [
    {
        id: '1',
        name: 'João Silva',
        email: 'joao@teste.com',
        password: '123456',
        address: {
            street: 'Rua das Flores, 123',
            city: 'São Paulo',
            state: 'SP',
            zipCode: '01234-567',
            neighborhood: 'Centro',
        },
        createdAt: new Date(),
    },
];

export const findUserByEmail = (email: string): User | undefined => {
    return testUsers.find(user => user.email === email);
};

export const findUserById = (id: string): User | undefined => {
    return testUsers.find(user => user.id === id);
};

export const emailExists = (email: string): boolean => {
    return testUsers.some(user => user.email === email);
};
