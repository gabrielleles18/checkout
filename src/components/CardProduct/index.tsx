import { Minus, Plus, Trash } from 'lucide-react';
import Image from 'next/image';
import { Button } from '../ui/button';
import { Card, CardDescription, CardTitle } from '../ui/card';
import { useCart } from '@/contexts/CartContext';

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
}

export default function CardProduct({ product, quantity }: { product: Product, quantity: number }) {
    const { updateQuantity, removeFromCart } = useCart();
    
    return (
        <Card className="flex flex-row p-4 gap-4" key={product.id}>
            <Image
                src={product.image as string}
                alt={product.name}
                width={100}
                height={100}
                className="rounded-lg"
            />
            <div className="flex flex-col flex-1 align-middle justify-center">
                <CardTitle className="text-lg font-semibold">
                    {product.name}
                </CardTitle>
                <CardDescription className="text-sm text-slate-600 dark:text-slate-400">
                    {product.description}
                </CardDescription>

                <div className="text-sm text-slate-600 dark:text-slate-400 gap-2 flex items-center mt-2">
                    <Button variant="outline" size="sm" className="w-8 h-8" onClick={() => updateQuantity(product.id, quantity - 1)}>
                        <Minus className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                    </Button>
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                        {quantity}
                    </span>
                    <Button variant="outline" size="sm" className="w-8 h-8" onClick={() => updateQuantity(product.id, quantity + 1)}>
                        <Plus className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                    </Button>
                </div>
            </div>

            <div className="flex justify-between items-end flex-col">
                <Button variant="outline" size="sm" onClick={() => removeFromCart(product.id)}>
                    <Trash className="h-4 w-4 text-red-500" />
                </Button>
                <div className="text-xl font-medium text-slate-600 dark:text-slate-400">
                    R${' '}
                    {product.price.toLocaleString('pt-BR', {
                        minimumFractionDigits: 2,
                    })}
                </div>
            </div>
        </Card>
    );
}
