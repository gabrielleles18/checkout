import { PaymentMethod } from '../types';

export const paymentMethods: PaymentMethod[] = [
    {
        id: 'card-credit',
        type: 'card',
        name: 'Cartão de Crédito',
        description: 'Visa, Mastercard, Elo, American Express',
        icon: '💳',
        enabled: true,
        processingFee: 0.029, // 2.9%
        minAmount: 1,
        maxAmount: 10000,
    },
    {
        id: 'boleto',
        type: 'boleto',
        name: 'Boleto Bancário',
        description: 'Pagamento em até 3 dias úteis',
        icon: '📄',
        enabled: true,
        processingFee: 0.0149, // 1.49%
        minAmount: 10,
        maxAmount: 50000,
    },
    {
        id: 'pix',
        type: 'pix',
        name: 'PIX',
        description: 'Pagamento instantâneo',
        icon: '⚡',
        enabled: true,
        processingFee: 0.0099, // 0.99%
        minAmount: 1,
        maxAmount: 100000,
    },
];

export const getAvailablePaymentMethods = (amount: number): PaymentMethod[] => {
    return paymentMethods.filter(
        method =>
            method.enabled &&
            amount >= (method.minAmount || 0) &&
            amount <= (method.maxAmount || Infinity)
    );
};

export const calculateProcessingFee = (
    amount: number,
    methodId: string
): number => {
    const method = paymentMethods.find(m => m.id === methodId);
    if (!method || !method.processingFee) return 0;

    return amount * method.processingFee;
};
