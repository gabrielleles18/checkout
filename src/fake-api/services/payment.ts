import { calculateProcessingFee } from '../data/payment-methods';
import { ApiResponse, CheckoutData } from '../types';

// Simula processamento de pagamento
export const processPayment = async (
    checkoutData: CheckoutData,
    amount: number
): Promise<ApiResponse<any>> => {
    // Simula delay da API
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
        const paymentMethod = checkoutData.payment.method;
        const processingFee = calculateProcessingFee(amount, paymentMethod);

        switch (paymentMethod) {
            case 'card-credit':
                return processCardPayment(checkoutData, amount, processingFee);

            case 'boleto':
                return processBoletoPayment(
                    checkoutData,
                    amount,
                    processingFee
                );

            case 'pix':
                return processPixPayment(checkoutData, amount, processingFee);

            default:
                throw new Error('Método de pagamento não suportado');
        }
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Erro desconhecido',
        };
    }
};

const processCardPayment = (
    checkoutData: CheckoutData,
    amount: number,
    fee: number
): ApiResponse<any> => {
    // Simula validação do cartão (90% de sucesso)
    const isSuccess = Math.random() > 0.1;

    if (!isSuccess) {
        return {
            success: false,
            error: 'Cartão recusado. Verifique os dados ou tente outro cartão.',
        };
    }

    return {
        success: true,
        data: {
            transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            status: 'approved',
            amount: amount + fee,
            method: 'card',
            installments: checkoutData.payment.installments || 1,
            processingFee: fee,
            authorizationCode: `AUTH_${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
            processedAt: new Date().toISOString(),
        },
        message: 'Pagamento aprovado com sucesso!',
    };
};

const processBoletoPayment = (
    checkoutData: CheckoutData,
    amount: number,
    fee: number
): ApiResponse<any> => {
    const boletoNumber = generateBoletoNumber();
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 3); // 3 dias úteis

    return {
        success: true,
        data: {
            transactionId: `BOL_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            status: 'pending',
            amount: amount + fee,
            method: 'boleto',
            processingFee: fee,
            boletoNumber,
            barcode: generateBarcode(),
            dueDate: dueDate.toISOString(),
            instructions:
                'Pague até a data de vencimento para confirmar seu pedido.',
            processedAt: new Date().toISOString(),
        },
        message: 'Boleto gerado com sucesso!',
    };
};

const processPixPayment = (
    checkoutData: CheckoutData,
    amount: number,
    fee: number
): ApiResponse<any> => {
    return {
        success: true,
        data: {
            transactionId: `PIX_${Date.now()}_${Math.random().toString(36).substr(36).substr(2, 9)}`,
            status: 'pending',
            amount: amount + fee,
            method: 'pix',
            processingFee: fee,
            pixCode: generatePixCode(),
            qrCode: `data:image/png;base64,${generateFakeQRCode()}`,
            expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 min
            processedAt: new Date().toISOString(),
        },
        message: 'Código PIX gerado com sucesso!',
    };
};

const generateBoletoNumber = (): string => {
    return Array.from({ length: 47 }, () =>
        Math.floor(Math.random() * 10)
    ).join('');
};

const generateBarcode = (): string => {
    return Array.from({ length: 44 }, () =>
        Math.floor(Math.random() * 10)
    ).join('');
};

const generatePixCode = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from(
        { length: 32 },
        () => chars[Math.floor(Math.random() * chars.length)]
    ).join('');
};

const generateFakeQRCode = (): string => {
    return 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
};

export const simulatePaymentConfirmation = async (
    transactionId: string
): Promise<ApiResponse<any>> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simula 95% de confirmação de pagamento
    const isConfirmed = Math.random() > 0.05;

    return {
        success: true,
        data: {
            transactionId,
            status: isConfirmed ? 'confirmed' : 'failed',
            confirmedAt: isConfirmed ? new Date().toISOString() : null,
        },
        message: isConfirmed
            ? 'Pagamento confirmado!'
            : 'Pagamento não confirmado',
    };
};
