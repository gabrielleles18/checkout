'use client';

import LoadingSpinner from '@/components/LoadingSpinner';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { fakeLogin } from '@/fake-api/services/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2Icon, TriangleAlertIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
const loginSchema = z.object({
    email: z.string().email('E-mail inválido'),
    password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

type LoginForm = z.infer<typeof loginSchema>;

interface User {
    id: string;
    name: string;
    email: string;
}

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
    });

    const router = useRouter();
    const [isLoadingLogin, setIsLoadingLogin] = useState(false);
    const {
        isAuthenticated,
        isLoading: isLoadingAuth,
        updateAuthData,
    } = useAuth();

    useEffect(() => {
        if (isAuthenticated && !isLoadingAuth) {
            router.push('/');
        }
    }, [isAuthenticated, isLoadingAuth, router]);

    if (isLoadingAuth) {
        return <LoadingSpinner />;
    }

    if (isAuthenticated) {
        return null;
    }

    return (
        <div className="flex justify-center items-center h-screen">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Login</CardTitle>
                    <CardDescription>
                        Realize o login para continuar.
                    </CardDescription>
                    <CardAction>
                        <Button variant="link" asChild className="text-sm">
                            <Link href="/register">Inscreva-se</Link>
                        </Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <form
                        id="login-form"
                        onSubmit={handleSubmit(async data => {
                            setIsLoadingLogin(true);
                            try {
                                const response = await fakeLogin(
                                    data.email,
                                    data.password
                                );

                                if (response.success) {
                                    toast.success(response.message);

                                    updateAuthData(
                                        response.user,
                                        response.token
                                    );

                                    setTimeout(() => {
                                        router.push('/');
                                    }, 100);
                                }
                            } catch (error) {
                                toast.error(
                                    error instanceof Error
                                        ? error.message
                                        : 'Erro ao fazer login',
                                    {
                                        duration: 3000,
                                        position: 'top-center',
                                        className: 'bg-red-500 text-white',
                                        icon: (
                                            <TriangleAlertIcon className="size-4" />
                                        ),
                                    }
                                );
                            } finally {
                                setIsLoadingLogin(false);
                            }
                        })}
                    >
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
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
                            <div className="grid gap-2">
                                <Label htmlFor="password">Senha</Label>
                                <Input
                                    {...register('password')}
                                    id="password"
                                    type="password"
                                    placeholder="********"
                                    required
                                />
                                {errors.password && (
                                    <p className="text-sm text-red-500">
                                        {errors.password.message}
                                    </p>
                                )}
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter>
                    <Button
                        type="submit"
                        form="login-form"
                        className="w-full"
                        disabled={isLoadingLogin}
                    >
                        {isLoadingLogin ? (
                            <Loader2Icon className="size-4 animate-spin" />
                        ) : (
                            'Entrar'
                        )}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
