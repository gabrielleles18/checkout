import { Check } from 'lucide-react';
import { Card } from '../ui/card';
interface StepsProps {
    currentStep: string;
}

export default function Steps({ currentStep }: StepsProps) {
    const steps = [
        {
            number: '1',
            label: 'Carrinho',
        },
        {
            number: '2',
            label: 'Entrega',
        },
        {
            number: '3',
            label: 'Pagamento',
        },
        {
            number: '4',
            label: 'Confirmação',
        },
    ];

    return (
        <div className="flex items-center gap-4 max-w-7xl">
            {steps.map((step, index) => {
                const isActive = step.number === currentStep;

                const isCompletedStep =
                    parseInt(step.number) < parseInt(currentStep);

                const isCompletedStepBorderColor =
                    parseInt(step.number) < parseInt(currentStep) + 1;

                return (
                    <div key={step.number} className="flex items-center gap-2">
                        {index > 0 && (
                            <div
                                className={`divider min-w-36 border-1 ${isCompletedStepBorderColor ? 'border-green-500' : 'border-zinc-200 dark:border-zinc-700'}`}
                            ></div>
                        )}
                        <div className={`flex items-center gap-2 flex-col`}>
                            <Card
                                className={`w-12 p-0 h-12 flex items-center justify-center border-2 rounded-full 
                                    ${isCompletedStep ? 'bg-green-500 text-white' : isActive ? 'bg-primary text-white' : 'text-zinc-500 dark:text-zinc-400'}`}
                            >
                                {isCompletedStep ? (
                                    <Check className="size-4 text-white" />
                                ) : (
                                    step.number
                                )}
                            </Card>
                            <span
                                className={`text-sm font-medium ${isCompletedStep ? 'text-primary' : isActive ? 'text-primary' : 'text-zinc-400 dark:text-zinc-600'}`}
                            >
                                {step.label}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
