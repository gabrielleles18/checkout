import { Cart } from '@/fake-api/types';
import CardProduct from '../CardProduct';
import { Button } from '../ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '../ui/card';

interface StepsCarrinhoProps {
    cart: Cart;
    setCurrentStep: (step: string) => void;
}

export default function StepsCarrinho({
    cart,
    setCurrentStep,
}: StepsCarrinhoProps) {
    return (
        <div className="flex flex-row gap-8 mt-20">
            <Card className="w-2/3 shadow-none border-none p-0 bg-transparent">
                <CardHeader className="px-0">
                    <CardTitle className="text-2xl font-normal">
                        Seu Carrinho
                    </CardTitle>
                </CardHeader>

                {cart?.items.map(item => (
                    <CardProduct
                        key={item.product.id}
                        product={item.product}
                        quantity={item.quantity}
                    />
                ))}
            </Card>
            <Card className="w-1/3 h-fit">
                <CardHeader>
                    <CardTitle className="text-xl font-normal">
                        Resumo do Pedido
                    </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                            <span className="text-md text-slate-600 dark:text-slate-400">
                                Subtotal
                            </span>
                            <span className="text-md font-medium text-slate-600 dark:text-slate-400">
                                {cart?.subtotal.toLocaleString('pt-BR', {
                                    minimumFractionDigits: 2,
                                })}
                            </span>
                        </div>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-md text-slate-600 dark:text-slate-400">
                            Frete
                        </span>
                        <span className="text-md font-medium text-slate-600 dark:text-slate-400">
                            {cart?.shipping.toLocaleString('pt-BR', {
                                minimumFractionDigits: 2,
                            })}
                        </span>
                    </div>

                    <div className="border-1 border-slate-200 dark:border-slate-800"></div>

                    <div className="flex justify-between items-center">
                        <span className="text-md font-medium text-slate-900 dark:text-slate-100">
                            Total
                        </span>
                        <span className="text-md font-medium text-slate-600 dark:text-slate-400">
                            {cart?.total.toLocaleString('pt-BR', {
                                minimumFractionDigits: 2,
                            })}
                        </span>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button
                        className="w-full"
                        onClick={() => setCurrentStep('2')}
                    >
                        Continuar para entrega
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
