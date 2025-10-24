import { useCheckout as useCheckoutContext } from '@/contexts/CheckoutContext';
import { CheckoutData } from '@/fake-api/types';
import { useCallback } from 'react';

export const useCheckout = () => {
    const context = useCheckoutContext();

    const createCheckoutData = useCallback(
        (
            customer: CheckoutData['customer'],
            shipping: CheckoutData['shipping'],
            payment: CheckoutData['payment'],
            cart: CheckoutData['cart']
        ): CheckoutData => {
            return {
                cart,
                customer,
                shipping,
                payment,
            };
        },
        []
    );

    const isCheckoutDataComplete = useCallback(
        (data: CheckoutData | null): boolean => {
            if (!data) return false;

            return !!(
                data.cart &&
                data.cart.items.length > 0 &&
                data.customer?.name &&
                data.customer?.email &&
                data.customer?.phone &&
                data.shipping?.address &&
                data.shipping?.city &&
                data.shipping?.state &&
                data.shipping?.zipCode &&
                data.shipping?.neighborhood &&
                data.payment?.method
            );
        },
        []
    );

    const canProceedToStep = useCallback(
        (step: number): boolean => {
            if (!context.checkoutData) return false;

            switch (step) {
                case 2: 
                    return !!(
                        context.checkoutData.cart &&
                        context.checkoutData.cart.items.length > 0
                    );
                case 3:
                    return !!(
                        context.checkoutData.cart &&
                        context.checkoutData.customer?.name &&
                        context.checkoutData.customer?.email &&
                        context.checkoutData.customer?.phone &&
                        context.checkoutData.shipping?.address &&
                        context.checkoutData.shipping?.city &&
                        context.checkoutData.shipping?.state &&
                        context.checkoutData.shipping?.zipCode &&
                        context.checkoutData.shipping?.neighborhood
                    );
                case 4: 
                    return isCheckoutDataComplete(context.checkoutData);
                default:
                    return false;
            }
        },
        [context.checkoutData, isCheckoutDataComplete]
    );

    return {
        ...context,
        createCheckoutData,
        isCheckoutDataComplete,
        canProceedToStep,
    };
};
