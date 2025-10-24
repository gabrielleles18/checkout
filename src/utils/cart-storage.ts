export const CART_STORAGE_KEY = 'checkout-cart';

export const saveCartToStorage = (cart: any): void => {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
        console.error('Erro ao salvar carrinho no localStorage:', error);
    }
};

export const loadCartFromStorage = (): any => {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            return parsedCart;
        }
    } catch (error) {
        console.error('Erro ao carregar carrinho do localStorage:', error);
    }

    return null;
};
