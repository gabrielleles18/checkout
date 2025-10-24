interface LoadingSpinnerProps {
    message?: string;
    size?: 'sm' | 'md' | 'lg';
}

export default function LoadingSpinner({
    message = 'Carregando...',
    size = 'md',
}: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: 'h-4 w-4',
        md: 'h-8 w-8',
        lg: 'h-12 w-12',
    };

    return (
        <div className="flex items-center justify-center h-screen">
            <div className="text-center">
                <div
                    className={`animate-spin rounded-full border-b-2 border-gray-900 mx-auto ${sizeClasses[size]}`}
                ></div>
                <p className="mt-2 text-gray-600">{message}</p>
            </div>
        </div>
    );
}
