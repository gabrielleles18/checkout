'use client';

import { saveCheckout as saveCheckoutService } from '@/fake-api/services/checkout';
import { ApiResponse, CheckoutData } from '@/fake-api/types';
import React, {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from 'react';

interface CheckoutState {
    data: CheckoutData | null;
    isLoading: boolean;
    error: string | null;
    orderId: string | null;
}

const initialState: CheckoutState = {
    data: null,
    isLoading: false,
    error: null,
    orderId: null,
};

interface CheckoutContextType {
    checkoutData: CheckoutData | null;
    isLoading: boolean;
    error: string | null;
    orderId: string | null;

    setCheckoutData: (data: CheckoutData) => void;
    updateCheckoutData: (partialData: Partial<CheckoutData>) => void;
    saveCheckout: (
        data: CheckoutData
    ) => Promise<ApiResponse<{ orderId: string }>>;
    clearCheckout: () => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(
    undefined
);

interface CheckoutProviderProps {
    children: ReactNode;
}

export const CheckoutProvider: React.FC<CheckoutProviderProps> = ({
    children,
}) => {
    const [state, setState] = useState<CheckoutState>(initialState);

    const setCheckoutData = useCallback((data: CheckoutData) => {
        setState(prev => ({
            ...prev,
            data,
            error: null,
        }));
    }, []);

    const updateCheckoutData = useCallback(
        (partialData: Partial<CheckoutData>) => {
            setState(prev => ({
                ...prev,
                data: prev.data
                    ? { ...prev.data, ...partialData }
                    : (partialData as CheckoutData),
                error: null,
            }));
        },
        []
    );

    const saveCheckout = useCallback(
        async (
            data: CheckoutData
        ): Promise<ApiResponse<{ orderId: string }>> => {
            setState(prev => ({
                ...prev,
                isLoading: true,
                error: null,
            }));

            try {
                const result = await saveCheckoutService(data);

                if (result.success && result.data) {
                    setState(prev => ({
                        ...prev,
                        isLoading: false,
                        data,
                        orderId: result.data!.orderId,
                        error: null,
                    }));
                } else {
                    setState(prev => ({
                        ...prev,
                        isLoading: false,
                        error: result.error || 'Erro ao processar checkout',
                    }));
                }

                return result;
            } catch (error) {
                const errorMessage =
                    error instanceof Error ? error.message : 'Erro de conexão';

                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: errorMessage,
                }));

                return {
                    success: false,
                    error: errorMessage,
                };
            }
        },
        []
    );

    const clearCheckout = useCallback(() => {
        setState(initialState);
    }, []);

    const value: CheckoutContextType = {
        checkoutData: state.data,
        isLoading: state.isLoading,
        error: state.error,
        orderId: state.orderId,
        setCheckoutData,
        updateCheckoutData,
        saveCheckout,
        clearCheckout,
    };

    return (
        <CheckoutContext.Provider value={value}>
            {children}
        </CheckoutContext.Provider>
    );
};

export const useCheckout = (): CheckoutContextType => {
    const context = useContext(CheckoutContext);
    if (context === undefined) {
        throw new Error(
            'useCheckout deve ser usado dentro de um CheckoutProvider'
        );
    }
    return context;
};
