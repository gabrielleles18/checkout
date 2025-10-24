import { ApiResponse, CheckoutData } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateOrderId = (): string => {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5);
    return `ORD-${timestamp}-${random}`.toUpperCase();
};


const processPayment = async (data: CheckoutData): Promise<boolean> => {
    const paymentMethods = {
        card: 0.50, // 50% de sucesso
        pix: 0.10, // 18% de sucesso
        boleto: 0.99, // 99% de sucesso
    };

    const successRate =
        paymentMethods[data.payment.method as keyof typeof paymentMethods] ||
        0.9;

    await delay(2000);

    return Math.random() < successRate;
};

export const saveCheckout = async (
    data: CheckoutData
): Promise<ApiResponse<{ orderId: string }>> => {
    try {
      
        await delay(1000);

        const paymentSuccess = await processPayment(data);

        if (!paymentSuccess) {
            return {
                success: false,
                error: 'Falha no processamento do pagamento. Tente novamente.',
            };
        }

        const orderId = generateOrderId();

        console.log('Dados do checkout salvos:', {
            orderId,
            data,
            timestamp: new Date().toISOString(),
        });

        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push({
            orderId,
            data,
            status: 'confirmed',
            createdAt: new Date().toISOString(),
        });
        localStorage.setItem('orders', JSON.stringify(orders));

        return {
            success: true,
            data: { orderId },
            message: 'Checkout realizado com sucesso!',
        };
    } catch (error) {
        console.error('Erro ao salvar checkout:', error);

        return {
            success: false,
            error: 'Erro interno do servidor. Tente novamente.',
        };
    }
};