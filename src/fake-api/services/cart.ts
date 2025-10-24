import { Cart } from '../types';

export const calculateCartTotals = (
    items: Cart['items']
): Omit<Cart, 'items'> => {
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const shipping = subtotal >= 200 ? 0 : 15.9;
    const total = subtotal + shipping;

    return { subtotal, shipping, total };
};

export const validateProductForCart = (
    productId: string,
    quantity: number
): boolean => {
    return Boolean(productId && quantity > 0);
};

export const calculateShipping = (subtotal: number): number => {
    return subtotal >= 200 ? 0 : 15.9;
};

export const isCartEmpty = (cart: Cart): boolean => {
    return cart.items.length === 0;
};

export const getTotalItemsCount = (cart: Cart): number => {
    return cart.items.reduce((total, item) => total + item.quantity, 0);
};

export const getItemQuantity = (cart: Cart, productId: string): number => {
    const item = cart.items.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
};
