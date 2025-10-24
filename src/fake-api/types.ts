export interface PaymentMethod {
    id: string;
    type: 'card' | 'boleto' | 'pix';
    name: string;
    description: string;
    icon: string;
    enabled: boolean;
    processingFee?: number;
    minAmount?: number;
    maxAmount?: number;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
    subtotal: number;
}

export interface Cart {
    items: CartItem[];
    subtotal: number;
    shipping: number;
    total: number;
}

export interface CheckoutData {
    cart: Cart;
    customer: {
        name: string;
        email: string;
        phone: string;
    };
    shipping: {
        address: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string;
        neighborhood: string;
    };
    payment: {
        method: string;
        installments?: number;
        creditCard?: {
            number: string;
            name: string;
            expiration: string;
            securityCode: string;
        };
    };
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}
