export * from './types';

export * from './data/payment-methods';
export * from './data/products';

export * from './services/cart';
export * from './services/checkout';
export * from './services/payment';

export { CartProvider, useCart } from '../contexts/CartContext';
export { CheckoutProvider, useCheckout } from '../contexts/CheckoutContext';

export const simulateNetworkDelay = (ms: number = 1000): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

export const simulateNetworkError = (): boolean => {
    return Math.random() < 0.1;
};
