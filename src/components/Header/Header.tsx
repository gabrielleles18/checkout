'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { LogOut, ShoppingCart, UserIcon, XIcon } from 'lucide-react';
import Link from 'next/link';
import CardProduct from '../CardProduct';
import { Button } from '../ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '../ui/sheet';

export default function Header() {
    const { cart } = useCart();
    const { user, isAuthenticated, logout } = useAuth();

    return (
        <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href="/">
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                            Store.Dev
                        </h1>
                    </Link>
                    <div className="flex items-center gap-2">
                        {isAuthenticated && (
                            <Sheet>
                                <SheetTrigger asChild>
                                    <div className="relative">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="gap-2"
                                        >
                                            <ShoppingCart className="h-4 w-4" />
                                            Carrinho
                                            {cart?.items?.length > 0 && (
                                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                                    {cart?.items.length}
                                                </span>
                                            )}
                                        </Button>
                                    </div>
                                </SheetTrigger>
                                <SheetContent>
                                    <SheetHeader>
                                        <SheetTitle>
                                            Resumo do Carrinho
                                        </SheetTitle>
                                    </SheetHeader>

                                    <div className="flex flex-col px-4">
                                        <div className="space-y-2">
                                            {cart?.items.length > 0 ? (
                                                cart?.items.map(item => (
                                                    <CardProduct
                                                        key={item.product.id}
                                                        product={item.product}
                                                        quantity={item.quantity}
                                                    />
                                                ))
                                            ) : (
                                                <div className="flex h-full">
                                                    <span className="text-zinc-700 dark:text-zinc-300">
                                                        Carrinho vazio
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="border-t border-zinc-200 dark:border-zinc-800 mt-4 pt-4">
                                            {cart?.total > 0 && (
                                                <div className="flex justify-between items-center text-lg font-bold">
                                                    <span className="text-zinc-900 dark:text-white">
                                                        Total:
                                                    </span>
                                                    <span className="text-green-600 dark:text-green-400">
                                                        R${' '}
                                                        {cart?.total.toLocaleString(
                                                            'pt-BR',
                                                            {
                                                                minimumFractionDigits: 2,
                                                            }
                                                        )}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <SheetFooter>
                                        {cart?.items?.length > 0 && (
                                            <Link href="/checkout">
                                                <Button
                                                    type="submit"
                                                    className="w-full cursor-pointer"
                                                >
                                                    <ShoppingCart className="h-4 w-4" />
                                                    Ir para o checkout
                                                </Button>
                                            </Link>
                                        )}
                                        <SheetClose asChild>
                                            <Button
                                                variant="outline"
                                                className="w-full"
                                            >
                                                <XIcon className="h-4 w-4" />
                                                Fechar
                                            </Button>
                                        </SheetClose>
                                    </SheetFooter>
                                </SheetContent>
                            </Sheet>
                        )}
                        <DropdownMenu modal={false}>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="outline"
                                    aria-label="Open menu"
                                    size="icon-sm"
                                >
                                    <UserIcon />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-48" align="end">
                                {isAuthenticated && user ? (
                                    <>
                                        <div className="px-3 py-2 border-b border-zinc-200 dark:border-zinc-700">
                                            <p className="text-sm font-medium text-zinc-900 dark:text-white">
                                                {user.name}
                                            </p>
                                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                                {user.email}
                                            </p>
                                        </div>
                                        <Button
                                            variant="link"
                                            size="sm"
                                            className="w-full cursor-pointer"
                                            onClick={logout}
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Sair
                                        </Button>
                                    </>
                                ) : (
                                    <Link href="/login">
                                        <Button
                                            variant="link"
                                            size="sm"
                                            className="w-full cursor-pointer"
                                        >
                                            <UserIcon className="h-4 w-4" />
                                            Login
                                        </Button>
                                    </Link>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>
        </header>
    );
}
