import { useCheckout } from '@/contexts/CheckoutContext';
import { getAvailablePaymentMethods } from '@/fake-api/data/payment-methods';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreditCard, FileText, QrCode } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

const checkoutSchema = z.object({
    number: z.string().min(16, 'Número deve ter pelo menos 16 caracteres'),
    name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
    expiration: z.string().min(5, 'Validade deve ter pelo menos 5 caracteres'),
    securityCode: z
        .string()
        .min(3, 'Código de segurança deve ter pelo menos 3 caracteres'),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

interface StepsPagamentosProps {
    setCurrentStep: (step: string) => void;
}
export default function StepsPagamentos({
    setCurrentStep,
}: StepsPagamentosProps) {
    const availablePaymentMethods = getAvailablePaymentMethods(100);
    const [selectedPaymentTypeState, setSelectedPaymentTypeState] = useState<
        'card' | 'boleto' | 'pix'
    >('card');

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CheckoutForm>({
        resolver: zodResolver(checkoutSchema),
    });

    const { updateCheckoutData } = useCheckout();

    useEffect(() => {
        updateCheckoutData({
            payment: {
                method: selectedPaymentTypeState,
                installments: 1,
            },
        });
    }, [selectedPaymentTypeState, updateCheckoutData]);

    return (
        <div className="flex flex-row gap-8 mt-20 justify-center">
            <Card className="w-2/3">
                <CardHeader>
                    <CardTitle className="text-2xl font-normal">
                        Forma de Pagamento
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-4">
                        {availablePaymentMethods.map(method => (
                            <Card
                                key={method.id}
                                className={`flex flex-row gap-4 items-center px-4 cursor-pointer
                                ${selectedPaymentTypeState === method.type ? 'bg-slate-100 dark:bg-slate-800 border-green-800 dark:border-slate-700' : 'border-transparent'}`}
                                onClick={() =>
                                    setSelectedPaymentTypeState(method.type)
                                }
                            >
                                {method.type === 'card' && (
                                    <CreditCard className="size-8 text-slate-600 dark:text-slate-400" />
                                )}
                                {method.type === 'boleto' && (
                                    <FileText className="size-8 text-slate-600 dark:text-slate-400" />
                                )}
                                {method.type === 'pix' && (
                                    <QrCode className="size-8 text-slate-600 dark:text-slate-400" />
                                )}

                                <div className="flex flex-col">
                                    <span className="text-md font-medium text-slate-600 dark:text-slate-400">
                                        {method.name}
                                    </span>
                                    <p>{method.description}</p>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {selectedPaymentTypeState === 'pix' && (
                        <h2 className="text-md font-normal text-slate-600 dark:text-slate-400 mt-4">
                            Após confirmar o pedido, você receberá um QR Code
                            para realizar o pagamento via PIX.
                        </h2>
                    )}

                    {selectedPaymentTypeState === 'boleto' && (
                        <h2 className="text-md font-normal text-slate-600 dark:text-slate-400 mt-4">
                            O boleto será gerado após a confirmação do pedido e
                            poderá ser pago em qualquer banco.
                        </h2>
                    )}

                    {selectedPaymentTypeState === 'card' && (
                        <form
                            id="payment-form"
                            onSubmit={handleSubmit(data => {
                                updateCheckoutData({
                                    payment: {
                                        method: selectedPaymentTypeState,
                                        installments: 1,
                                        creditCard: {
                                            number: data.number,
                                            name: data.name,
                                            expiration: data.expiration,
                                            securityCode: data.securityCode,
                                        },
                                    },
                                });
                            })}
                            className="mt-8"
                        >
                            <div className="flex flex-col gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="number">
                                        Número do Cartão
                                    </Label>
                                    <Input
                                        {...register('number')}
                                        id="number"
                                        type="number"
                                        placeholder="1234 5678 9012 3456"
                                        required
                                    />
                                    {errors.number && (
                                        <p className="text-sm text-red-500">
                                            {errors.number.message}
                                        </p>
                                    )}
                                </div>

                                <div className="grid gap-2 w-full">
                                    <Label htmlFor="name">
                                        Nome do Titular
                                    </Label>
                                    <Input
                                        {...register('name')}
                                        id="name"
                                        type="text"
                                        placeholder="John Doe"
                                    />
                                    {errors.name && (
                                        <p className="text-sm text-red-500">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-row gap-4 w-full justify-between">
                                    <div className="grid gap-2 w-full">
                                        <Label htmlFor="expiration">
                                            Validade
                                        </Label>
                                        <Input
                                            {...register('expiration')}
                                            id="expiration"
                                            type="text"
                                            placeholder="MM/YY"
                                            required
                                        />
                                        {errors.expiration && (
                                            <p className="text-sm text-red-500">
                                                {errors.expiration.message}
                                            </p>
                                        )}
                                    </div>
                                    <div className="grid gap-2 w-full">
                                        <Label htmlFor="securityCode">
                                            Código de Segurança
                                        </Label>
                                        <Input
                                            {...register('securityCode')}
                                            id="securityCode"
                                            type="text"
                                            placeholder="123"
                                            required
                                        />
                                        {errors.securityCode && (
                                            <p className="text-sm text-red-500">
                                                {errors.securityCode.message}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-row gap-4 mt-8">
                                <Button
                                    className="w-1/2"
                                    type="submit"
                                    form="payment-form"
                                >
                                    Verificar Pagamento
                                </Button>
                            </div>
                        </form>
                    )}
                </CardContent>
                <CardFooter className="flex flex-row gap-4 mt-8">
                    <Button
                        variant="outline"
                        className="w-1/2"
                        onClick={() => setCurrentStep('2')}
                    >
                        Voltar
                    </Button>
                    <Button
                        className="w-1/2"
                        onClick={() => setCurrentStep('4')}
                    >
                        Continuar para pagamento
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
