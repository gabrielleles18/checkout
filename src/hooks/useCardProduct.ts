import { useCart } from '@/contexts/CartContext';

export const useCardProduct = (productId: string) => {
    const { cart, addToCart, removeFromCart, updateQuantity, getItemQuantity } =
        useCart();

    const currentQuantity = getItemQuantity(productId);
    const isInCart = currentQuantity > 0;

    const handleAddToCart = () => {
        addToCart(productId, 1);
    };

    const handleRemoveFromCart = () => {
        removeFromCart(productId);
    };

    const handleUpdateQuantity = (newQuantity: number) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            updateQuantity(productId, newQuantity);
        }
    };

    const handleIncrement = () => {
        handleUpdateQuantity(currentQuantity + 1);
    };

    const handleDecrement = () => {
        handleUpdateQuantity(currentQuantity - 1);
    };

    return {
        currentQuantity,
        isInCart,
        handleAddToCart,
        handleRemoveFromCart,
        handleUpdateQuantity,
        handleIncrement,
        handleDecrement,
    };
};
