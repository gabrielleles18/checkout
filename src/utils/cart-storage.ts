export const CART_STORAGE_KEY = 'checkout-cart';

export const saveCartToStorage = (cart: any): void => {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        console.log('Carrinho salvo no localStorage:', cart);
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
            console.log('Carrinho carregado do localStorage:', parsedCart);
            return parsedCart;
        }
    } catch (error) {
        console.error('Erro ao carregar carrinho do localStorage:', error);
    }

    return null;
};

export const removeCartFromStorage = (): void => {
    if (typeof window === 'undefined') return;

    try {
        localStorage.removeItem(CART_STORAGE_KEY);
        console.log('Carrinho removido do localStorage');
    } catch (error) {
        console.error('Erro ao remover carrinho do localStorage:', error);
    }
};

export const hasCartInStorage = (): boolean => {
    if (typeof window === 'undefined') return false;

    return localStorage.getItem(CART_STORAGE_KEY) !== null;
};
