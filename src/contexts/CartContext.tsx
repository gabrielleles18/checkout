'use client';

import { getProductById } from '@/fake-api/data/products';
import { Cart, CartItem } from '@/fake-api/types';
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useReducer,
} from 'react';

// Chave para o localStorage
const CART_STORAGE_KEY = 'checkout-cart';

// Função para carregar carrinho do localStorage
const loadCartFromStorage = (): Cart => {
    if (typeof window === 'undefined') {
        return {
            items: [],
            subtotal: 0,
            shipping: 0,
            total: 0,
        };
    }

    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            // Valida se o carrinho tem a estrutura correta
            if (parsedCart.items && Array.isArray(parsedCart.items)) {
                return parsedCart;
            }
        }
    } catch (error) {
        console.error('Erro ao carregar carrinho do localStorage:', error);
    }

    return {
        items: [],
        subtotal: 0,
        shipping: 0,
        total: 0,
    };
};

// Função para salvar carrinho no localStorage
const saveCartToStorage = (cart: Cart): void => {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
        console.error('Erro ao salvar carrinho no localStorage:', error);
    }
};

// Estado inicial do carrinho
const initialState: Cart = loadCartFromStorage();

// Tipos para as ações do reducer
type CartAction =
    | { type: 'ADD_TO_CART'; payload: { productId: string; quantity: number } }
    | { type: 'REMOVE_FROM_CART'; payload: { productId: string } }
    | {
          type: 'UPDATE_QUANTITY';
          payload: { productId: string; quantity: number };
      }
    | { type: 'CLEAR_CART' }
    | { type: 'LOAD_CART'; payload: Cart };

// Função para recalcular totais
const calculateTotals = (items: CartItem[]): Omit<Cart, 'items'> => {
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const shipping = subtotal >= 200 ? 0 : 15.9;
    const total = subtotal + shipping;

    return { subtotal, shipping, total };
};

// Reducer para gerenciar o estado do carrinho
const cartReducer = (state: Cart, action: CartAction): Cart => {
    switch (action.type) {
        case 'ADD_TO_CART': {
            const { productId, quantity } = action.payload;
            const product = getProductById(productId);

            if (!product) {
                throw new Error('Produto não encontrado');
            }

            // Verifica se o produto já está no carrinho
            const existingItemIndex = state.items.findIndex(
                item => item.product.id === productId
            );

            let newItems: CartItem[];

            if (existingItemIndex >= 0) {
                // Atualiza a quantidade do item existente
                newItems = state.items.map((item, index) =>
                    index === existingItemIndex
                        ? {
                              ...item,
                              quantity: item.quantity + quantity,
                              subtotal:
                                  item.product.price *
                                  (item.quantity + quantity),
                          }
                        : item
                );
            } else {
                // Adiciona novo item ao carrinho
                const newItem: CartItem = {
                    product,
                    quantity,
                    subtotal: product.price * quantity,
                };
                newItems = [...state.items, newItem];
            }

            const totals = calculateTotals(newItems);

            return {
                items: newItems,
                ...totals,
            };
        }

        case 'REMOVE_FROM_CART': {
            const { productId } = action.payload;
            const newItems = state.items.filter(
                item => item.product.id !== productId
            );

            const totals = calculateTotals(newItems);

            return {
                items: newItems,
                ...totals,
            };
        }

        case 'UPDATE_QUANTITY': {
            const { productId, quantity } = action.payload;

            if (quantity <= 0) {
                // Remove o item se a quantidade for 0 ou menor
                return cartReducer(state, {
                    type: 'REMOVE_FROM_CART',
                    payload: { productId },
                });
            }

            const newItems = state.items.map(item =>
                item.product.id === productId
                    ? {
                          ...item,
                          quantity,
                          subtotal: item.product.price * quantity,
                      }
                    : item
            );

            const totals = calculateTotals(newItems);

            return {
                items: newItems,
                ...totals,
            };
        }

        case 'CLEAR_CART':
            return initialState;

        case 'LOAD_CART':
            return action.payload;

        default:
            return state;
    }
};

// Interface do contexto
interface CartContextType {
    cart: Cart;
    addToCart: (productId: string, quantity?: number) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getItemQuantity: (productId: string) => number;
    getTotalItems: () => number;
}

// Cria o contexto
const CartContext = createContext<CartContextType | undefined>(undefined);

// Props do provider
interface CartProviderProps {
    children: ReactNode;
}

// Provider do contexto
export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
    const [cart, dispatch] = useReducer(cartReducer, initialState);

    // Salva o carrinho no localStorage sempre que ele mudar
    useEffect(() => {
        saveCartToStorage(cart);
    }, [cart]);

    const addToCart = (productId: string, quantity: number = 1) => {
        dispatch({
            type: 'ADD_TO_CART',
            payload: { productId, quantity },
        });
    };

    const removeFromCart = (productId: string) => {
        dispatch({
            type: 'REMOVE_FROM_CART',
            payload: { productId },
        });
    };

    const updateQuantity = (productId: string, quantity: number) => {
        dispatch({
            type: 'UPDATE_QUANTITY',
            payload: { productId, quantity },
        });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
        // Remove também do localStorage
        if (typeof window !== 'undefined') {
            localStorage.removeItem(CART_STORAGE_KEY);
        }
    };

    const getItemQuantity = (productId: string): number => {
        const item = cart.items.find(item => item.product.id === productId);
        return item ? item.quantity : 0;
    };

    const getTotalItems = (): number => {
        return cart.items.reduce((total, item) => total + item.quantity, 0);
    };

    const value: CartContextType = {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        getTotalItems,
    };

    return (
        <CartContext.Provider value={value}>{children}</CartContext.Provider>
    );
};

// Hook para usar o contexto
export const useCart = (): CartContextType => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart deve ser usado dentro de um CartProvider');
    }
    return context;
};
