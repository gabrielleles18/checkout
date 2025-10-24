import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useCheckout } from '@/contexts/CheckoutContext';
import { zodResolver } from '@hookform/resolvers/zod';
import { redirect } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface StepsEntregaProps {
    setCurrentStep: (step: string) => void;
}

const checkoutSchema = z.object({
    name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
    email: z.string().email('E-mail inválido'),
    phone: z.string().min(11, 'Telefone deve ter pelo menos 11 caracteres'),
    address: z.string().min(3, 'Endereço deve ter pelo menos 3 caracteres'),
    city: z.string().min(3, 'Cidade deve ter pelo menos 3 caracteres'),
    state: z.string().min(2, 'Estado deve ter pelo menos 2 caracteres'),
    cep: z.string().min(8, 'CEP deve ter pelo menos 8 caracteres'),
    complement: z.string().optional(),
    bairro: z.string().min(3, 'Bairro deve ter pelo menos 3 caracteres'),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function StepsEntrega({ setCurrentStep }: StepsEntregaProps) {
    const { cart } = useCart();
    const { checkoutData, updateCheckoutData } = useCheckout();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CheckoutForm>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            name: checkoutData?.customer?.name || '',
            email: checkoutData?.customer?.email || '',
            phone: checkoutData?.customer?.phone || '',
            address: checkoutData?.shipping?.address || '',
            city: checkoutData?.shipping?.city || '',
            state: checkoutData?.shipping?.state || '',
            cep: checkoutData?.shipping?.zipCode || '',
            complement: checkoutData?.shipping?.complement || '',
            bairro: checkoutData?.shipping?.neighborhood || '',
        },
    });

    const { isAuthenticated, isLoading } = useAuth();
    if (!isAuthenticated && !isLoading) {
        return redirect('/login');
    }

    return (
        <div className="flex flex-row gap-8 mt-20 justify-center">
            <Card className="w-2/3">
                <CardHeader>
                    <CardTitle className="text-2xl font-normal">
                        Informações de Entrega
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form
                        id="delivery-form"
                        onSubmit={handleSubmit(data => {
                            updateCheckoutData({
                                cart,
                                customer: {
                                    name: data.name,
                                    email: data.email,
                                    phone: data.phone,
                                },
                                shipping: {
                                    address: data.address,
                                    city: data.city,
                                    state: data.state,
                                    zipCode: data.cep,
                                    complement: data.complement,
                                    neighborhood: data.bairro,
                                },
                                payment: {
                                    method: 'card-credit',
                                    installments: 1,
                                },
                            });
                            setCurrentStep('3');
                        })}
                    >
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nome Completo</Label>
                                <Input
                                    {...register('name')}
                                    id="name"
                                    type="text"
                                    placeholder="John Doe"
                                    required
                                />
                                {errors.name && (
                                    <p className="text-sm text-red-500">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>
                            <div className="flex flex-row gap-4 w-full justify-between">
                                <div className="grid gap-2 w-full">
                                    <Label htmlFor="email">E-mail</Label>
                                    <Input
                                        {...register('email')}
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        required
                                    />
                                    {errors.email && (
                                        <p className="text-sm text-red-500">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>
                                <div className="grid gap-2 w-full">
                                    <Label htmlFor="phone">Telefone</Label>
                                    <Input
                                        {...register('phone')}
                                        id="phone"
                                        type="tel"
                                        placeholder="(11) 99999-9999"
                                        required
                                    />
                                    {errors.phone && (
                                        <p className="text-sm text-red-500">
                                            {errors.phone.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="flex flex-row gap-4 w-full justify-between">
                                <div className="grid gap-2 w-full">
                                    <Label htmlFor="cep">CEP</Label>
                                    <Input
                                        {...register('cep')}
                                        id="cep"
                                        type="text"
                                        placeholder="12345-678"
                                        required
                                    />
                                    {errors.cep && (
                                        <p className="text-sm text-red-500">
                                            {errors.cep.message}
                                        </p>
                                    )}
                                </div>
                                <div className="grid gap-2 w-full">
                                    <Label htmlFor="address">Endereço</Label>
                                    <Input
                                        {...register('address')}
                                        id="address"
                                        type="text"
                                        placeholder="Rua das Flores, 123"
                                        required
                                    />
                                    {errors.address && (
                                        <p className="text-sm text-red-500">
                                            {errors.address.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="grid gap-2 w-full">
                                <Label htmlFor="complement">Complemento</Label>
                                <Input
                                    {...register('complement')}
                                    id="complement"
                                    type="text"
                                    placeholder="Apartamento, bloco, etc."
                                />
                                {errors.complement && (
                                    <p className="text-sm text-red-500">
                                        {errors.complement.message}
                                    </p>
                                )}
                            </div>
                            <div className="flex flex-row gap-4 w-full justify-between">
                                <div className="grid gap-2 w-full">
                                    <Label htmlFor="bairro">Bairro</Label>
                                    <Input
                                        {...register('bairro')}
                                        id="bairro"
                                        type="text"
                                        placeholder="Vila Nova"
                                        required
                                    />
                                    {errors.bairro && (
                                        <p className="text-sm text-red-500">
                                            {errors.bairro.message}
                                        </p>
                                    )}
                                </div>
                                <div className="grid gap-2 w-full">
                                    <Label htmlFor="city">Cidade</Label>
                                    <Input
                                        {...register('city')}
                                        id="city"
                                        type="text"
                                        placeholder="São Paulo"
                                        required
                                    />
                                    {errors.city && (
                                        <p className="text-sm text-red-500">
                                            {errors.city.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="grid gap-2 w-full">
                                <Label htmlFor="state">Estado</Label>
                                <Input
                                    {...register('state')}
                                    id="state"
                                    type="text"
                                    placeholder="SP"
                                    required
                                />
                                {errors.state && (
                                    <p className="text-sm text-red-500">
                                        {errors.state.message}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-row gap-4 mt-12">
                            <Button
                                className="w-1/2"
                                variant="outline"
                                onClick={() => setCurrentStep('1')}
                            >
                                Voltar
                            </Button>
                            <Button
                                className="w-1/2"
                                type="submit"
                                form="delivery-form"
                            >
                                Continuar para pagamento
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
