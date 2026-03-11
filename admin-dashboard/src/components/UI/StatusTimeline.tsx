import { Check } from 'lucide-react';

interface StatusTimelineProps {
  steps: string[];
  currentStep: number;
}

export default function StatusTimeline({ steps, currentStep }: StatusTimelineProps) {
  return (
    <div className="w-full py-4">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isFuture = index > currentStep;

          return (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              {/* Step circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300
                    ${isCompleted ? 'bg-primary-500 text-white shadow-md' : ''}
                    ${isCurrent ? 'bg-primary-500 text-white shadow-lg pulse-dot' : ''}
                    ${isFuture ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500' : ''}
                  `}
                >
                  {isCompleted ? <Check size={16} strokeWidth={3} /> : index + 1}
                </div>
                <span
                  className={`
                    mt-2 text-xs font-medium text-center whitespace-nowrap
                    ${isCompleted || isCurrent ? 'text-primary-700 dark:text-primary-400' : 'text-gray-400 dark:text-gray-500'}
                  `}
                >
                  {step}
                </span>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-2 mt-[-1.25rem]">
                  <div
                    className={`h-0.5 w-full transition-colors duration-300 ${
                      index < currentStep
                        ? 'bg-primary-500'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
