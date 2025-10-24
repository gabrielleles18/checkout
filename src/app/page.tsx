'use client';

import LoadingSpinner from '@/components/LoadingSpinner';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { getAllProducts } from '@/fake-api/data/products';
import { Plus } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
    const { addToCart } = useCart();
    const products = getAllProducts();
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated && !isLoading) {
            router.push('/login');
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">
                        Produtos em Destaque
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Descubra nossos produtos mais populares
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(product => (
                        <Card
                            key={product.id}
                            className="hover:shadow-lg transition-shadow"
                        >
                            <CardHeader>
                                <div className="text-4xl mb-2">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        width={100}
                                        height={100}
                                    />
                                </div>
                                <CardTitle className="text-lg">
                                    {product.name}
                                </CardTitle>
                                <CardDescription className="text-sm">
                                    {product.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    R${' '}
                                    {product.price.toLocaleString('pt-BR', {
                                        minimumFractionDigits: 2,
                                    })}
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between gap-2">
                                <Button
                                    onClick={() => addToCart(product.id)}
                                    className="w-full gap-2 h-full cursor-pointer"
                                >
                                    <Plus className="h-4 w-4" />
                                    Adicionar ao Carrinho
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    );
}
