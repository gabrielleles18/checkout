'use client';

import Steps from '@/components/Steps';
import StepsCarrinho from '@/components/StepsCarrinho';
import StepsConfirmacao from '@/components/StepsConfirmacao';
import StepsEntrega from '@/components/StepsEntrega';
import StepsPagamentos from '@/components/StepsPagamentos';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useCheckout } from '@/contexts/CheckoutContext';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function CheckoutPage() {
    const [currentStep, setCurrentStep] = useState<string>('1');

    const { cart } = useCart();
    const { checkoutData, setCheckoutData, updateCheckoutData } = useCheckout();
    const { isAuthenticated, isLoading } = useAuth();

    // Inicializa os dados do carrinho no contexto de checkout
    useEffect(() => {
        if (cart && cart.items.length > 0) {
            updateCheckoutData({ cart });
        }
    }, [cart, updateCheckoutData]);

    if (!isAuthenticated && !isLoading) {
        return redirect('/login');
    }

    return (
        <div className="flex h-screen bg-zinc-50 dark:bg-zinc-900">
            <main className="w-[1216px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8 items-center justify-center flex flex-col mb-16">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">
                        Checkout
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Finalize sua compra
                    </p>
                </div>

                <div className="flex items-center justify-center">
                    <Steps currentStep={currentStep} />
                </div>

                {currentStep === '1' && (
                    <StepsCarrinho
                        cart={cart}
                        setCurrentStep={setCurrentStep}
                    />
                )}

                {currentStep === '2' && (
                    <StepsEntrega setCurrentStep={setCurrentStep} />
                )}

                {currentStep === '3' && (
                    <StepsPagamentos setCurrentStep={setCurrentStep} />
                )}

                {currentStep === '4' && (
                    <StepsConfirmacao setCurrentStep={setCurrentStep} />
                )}
            </main>
        </div>
    );
}
