import { Product } from '../types';

export const products: Product[] = [
    {
        id: '1',
        name: 'iPhone 15 Pro',
        description:
            'O mais avançado iPhone com chip A17 Pro e sistema de câmera profissional',
        price: 8999.0,
        image: 'https://placehold.co/800@3x.png',
    },
    {
        id: '2',
        name: 'MacBook Air M2',
        description:
            'Notebook ultraportátil com chip M2 e tela Liquid Retina de 13.6"',
        price: 12999.0,
        image: 'https://placehold.co/800@3x.png',
    },
    {
        id: '3',
        name: 'AirPods Pro 2',
        description:
            'Fones sem fio com cancelamento ativo de ruído e áudio espacial',
        price: 2499.0,
        image: 'https://placehold.co/800@3x.png',
    },
    {
        id: '4',
        name: 'iPad Pro 12.9"',
        description: 'Tablet profissional com chip M2 e tela Liquid Retina XDR',
        price: 8999.0,
        image: 'https://placehold.co/800@3x.png',
    },
    {
        id: '5',
        name: 'Apple Watch Series 9',
        description:
            'Relógio inteligente com GPS e monitoramento de saúde avançado',
        price: 3999.0,
        image: 'https://placehold.co/800@3x.png',
    },
    {
        id: '6',
        name: 'Magic Keyboard',
        description:
            'Teclado sem fio com teclas retroiluminadas e trackpad integrado',
        price: 1299.0,
        image: 'https://placehold.co/800@3x.png',
    },
];

export const getAllProducts = (): Product[] => {
    return products;
};

export const getProductById = (id: string): Product | undefined => {
    return products.find(product => product.id === id);
};

export const searchProducts = (query: string): Product[] => {
    const lowercaseQuery = query.toLowerCase();
    return products.filter(
        product =>
            product.name.toLowerCase().includes(lowercaseQuery) ||
            product.description.toLowerCase().includes(lowercaseQuery)
    );
};
