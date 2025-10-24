'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { useCheckout } from '@/contexts/CheckoutContext';
import {
    Building,
    Calendar,
    CheckCircle,
    Clock,
    CreditCard,
    DollarSign,
    Home,
    MapPin as LocationIcon,
    Mail,
    MapPin,
    Package,
    CreditCard as PaymentIcon,
    Phone,
    ShoppingBag,
    Truck,
    User,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

interface StepsConfirmacaoProps {
    setCurrentStep: (step: string) => void;
}

export default function StepsConfirmacao({
    setCurrentStep,
}: StepsConfirmacaoProps) {
    const {
        checkoutData,
        saveCheckout,
        isLoading,
        error,
        orderId,
        clearCheckout,
    } = useCheckout();
    const { clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);

    const handleConfirmCheckout = async () => {
        if (!checkoutData) {
            toast.error('Dados de checkout não encontrados');
            return;
        }

        setIsProcessing(true);

        try {
            const result = await saveCheckout(checkoutData);

            if (result.success) {
                toast.success('Checkout realizado com sucesso!');
                clearCart();
                clearCheckout;
            } else {
                toast.error(result.error || 'Erro ao processar checkout');
            }
        } catch (error) {
            toast.error('Erro inesperado ao processar checkout');
        } finally {
            setIsProcessing(false);
        }
    };

    if (!checkoutData || !checkoutData.cart) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                        Dados não encontrados
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                        Volte aos passos anteriores para preencher os dados
                        necessários.
                    </p>
                    <Button onClick={() => setCurrentStep('1')}>
                        Voltar ao início
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center mb-8 mt-12">
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                    Confirmação do Pedido
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400">
                    Revise os dados antes de finalizar sua compra
                </p>
            </div>

            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <p className="text-red-800 dark:text-red-200">{error}</p>
                </div>
            )}

            {orderId && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-green-800 dark:text-green-200 font-semibold text-lg mb-3">
                                Pedido realizado com sucesso!
                            </h3>
                            <div className="space-y-2">
                                <p className="text-green-700 dark:text-green-300">
                                    <strong>Número do pedido:</strong> {orderId}
                                </p>
                                <p className="text-green-700 dark:text-green-300">
                                    <strong>Data do pedido:</strong>{' '}
                                    {new Date().toLocaleDateString('pt-BR')}
                                </p>
                                <p className="text-green-700 dark:text-green-300">
                                    <strong>Status:</strong> Processando
                                </p>
                                <p className="text-green-700 dark:text-green-300">
                                    <strong>Previsão de entrega:</strong> 3-5
                                    dias úteis
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5 text-blue-600" />
                            Dados do Cliente
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center gap-3">
                            <User className="h-4 w-4 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Nome
                                </p>
                                <p className="font-medium">
                                    {checkoutData.customer?.name ||
                                        'Não informado'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="h-4 w-4 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Email
                                </p>
                                <p className="font-medium">
                                    {checkoutData.customer?.email ||
                                        'Não informado'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="h-4 w-4 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Telefone
                                </p>
                                <p className="font-medium">
                                    {checkoutData.customer?.phone ||
                                        'Não informado'}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Truck className="h-5 w-5 text-green-600" />
                            Endereço de Entrega
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-start gap-3">
                            <Home className="h-4 w-4 text-gray-500 mt-1" />
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Endereço
                                </p>
                                <p className="font-medium">
                                    {checkoutData.shipping?.address ||
                                        'Não informado'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Building className="h-4 w-4 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Bairro
                                </p>
                                <p className="font-medium">
                                    {checkoutData.shipping?.neighborhood ||
                                        'Não informado'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <LocationIcon className="h-4 w-4 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Cidade/Estado
                                </p>
                                <p className="font-medium">
                                    {checkoutData.shipping?.city ||
                                        'Não informado'}
                                    ,{' '}
                                    {checkoutData.shipping?.state ||
                                        'Não informado'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    CEP
                                </p>
                                <p className="font-medium">
                                    {checkoutData.shipping?.zipCode ||
                                        'Não informado'}
                                </p>
                            </div>
                        </div>
                        {checkoutData.shipping?.complement && (
                            <div className="flex items-center gap-3">
                                <Home className="h-4 w-4 text-gray-500" />
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Complemento
                                    </p>
                                    <p className="font-medium">
                                        {checkoutData.shipping.complement}
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <PaymentIcon className="h-5 w-5 text-purple-600" />
                            Pagamento
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center gap-3">
                            <CreditCard className="h-4 w-4 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Método
                                </p>
                                <p className="font-medium">
                                    {checkoutData.payment?.method ===
                                    'card-credit'
                                        ? 'Cartão de Crédito'
                                        : checkoutData.payment?.method ===
                                            'card-debit'
                                          ? 'Cartão de Débito'
                                          : checkoutData.payment?.method ===
                                              'pix'
                                            ? 'PIX'
                                            : checkoutData.payment?.method ===
                                                'boleto'
                                              ? 'Boleto Bancário'
                                              : checkoutData.payment?.method ||
                                                'Não informado'}
                                </p>
                            </div>
                        </div>
                        {checkoutData.payment?.installments && (
                            <div className="flex items-center gap-3">
                                <Calendar className="h-4 w-4 text-gray-500" />
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Parcelas
                                    </p>
                                    <p className="font-medium">
                                        {checkoutData.payment.installments}x
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <ShoppingBag className="h-5 w-5 text-orange-600" />
                            Resumo do Pedido
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-medium mb-3 flex items-center gap-2">
                                <Package className="h-4 w-4" />
                                Produtos (
                                {checkoutData.cart?.items?.length || 0})
                            </h4>
                            <div className="space-y-2">
                                {checkoutData.cart?.items?.map(
                                    (item, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                                        >
                                            <div className="flex-1">
                                                <p className="font-medium text-sm">
                                                    {item.product.name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    Qtd: {item.quantity}
                                                </p>
                                            </div>
                                            <p className="font-medium">
                                                R$ {item.subtotal.toFixed(2)}
                                            </p>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex justify-between items-center">
                                <span className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                    <DollarSign className="h-4 w-4" />
                                    Subtotal
                                </span>
                                <span className="font-medium">
                                    R${' '}
                                    {checkoutData.cart?.subtotal?.toFixed(2) ||
                                        '0,00'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                    <Truck className="h-4 w-4" />
                                    Frete
                                </span>
                                <span className="font-medium">
                                    R${' '}
                                    {checkoutData.cart?.shipping?.toFixed(2) ||
                                        '0,00'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-lg font-semibold pt-2 border-t border-gray-200 dark:border-gray-700">
                                <span>Total</span>
                                <span>
                                    R${' '}
                                    {checkoutData.cart?.total?.toFixed(2) ||
                                        '0,00'}
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex justify-between pt-6">
                <Link href="/">
                    <Button
                        variant="outline"
                        disabled={isLoading || isProcessing}
                        className="flex items-center gap-2"
                    >
                        <Home className="h-4 w-4" />
                        Voltar para a home
                    </Button>
                </Link>

                <Button
                    onClick={handleConfirmCheckout}
                    disabled={isLoading || isProcessing || !!orderId}
                    className="min-w-[200px] mb-8 flex items-center gap-2"
                >
                    {isLoading || isProcessing ? (
                        <>
                            <Clock className="h-4 w-4 animate-spin" />
                            Processando...
                        </>
                    ) : (
                        <>
                            <CheckCircle className="h-4 w-4" />
                            Confirmar Pedido
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
