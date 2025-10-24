import Header from '@/components/Header/Header';
import { AuthProvider } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import { CheckoutProvider } from '@/contexts/CheckoutContext';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Fluxo de Checkout',
    description: 'Fluxo de Checkout com ReactJS, Next.js, Shadcn UI, Tailwind.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased `}
            >
                <AuthProvider>
                    <CartProvider>
                        <CheckoutProvider>
                            <Header />
                            {children}
                            <Toaster
                                position="top-center"
                                toastOptions={{
                                    style: {
                                        zIndex: 9999,
                                    },
                                }}
                            />
                        </CheckoutProvider>
                    </CartProvider>
                </AuthProvider>
            </body>
        </html>
    );
}
