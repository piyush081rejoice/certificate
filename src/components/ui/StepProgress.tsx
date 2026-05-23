'use client';
import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  id: string;
  label: string;
  labelHi?: string;
  labelGu?: string;
}

interface StepProgressProps {
  steps: Step[];
  currentStep: number;
  completedSteps: number[];
  onStepClick?: (index: number) => void;
  language?: 'en' | 'hi' | 'gu';
}

export default function StepProgress({
  steps,
  currentStep,
  completedSteps,
  onStepClick,
  language = 'en',
}: StepProgressProps) {
  const getLabel = (step: Step) => {
    if (language === 'hi' && step.labelHi) return step.labelHi;
    if (language === 'gu' && step.labelGu) return step.labelGu;
    return step.label;
  };

  return (
    <div className="w-full overflow-x-auto scrollbar-thin">
      <div className="flex items-start gap-0 min-w-max px-2">
        {steps.map((step, idx) => {
          const isActive = idx === currentStep;
          const isCompleted = completedSteps.includes(idx);
          const isClickable = isCompleted || idx <= currentStep;

          return (
            <div key={`step-${step.id}`} className="flex items-center">
              <div
                className="progress-step"
                onClick={() => isClickable && onStepClick?.(idx)}
                style={{ cursor: isClickable ? 'pointer' : 'default' }}
              >
                <div
                  className={`progress-step-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                >
                  {isCompleted ? <Check size={14} strokeWidth={3} /> : <span>{idx + 1}</span>}
                </div>
                <span
                  className={`text-xs font-600 text-center max-w-16 leading-tight ${
                    isActive
                      ? 'text-primary'
                      : isCompleted
                        ? 'text-success'
                        : 'text-muted-foreground'
                  }`}
                  style={{ fontSize: '0.6875rem' }}
                >
                  {getLabel(step)}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`h-0.5 w-8 mx-1 mt-[-16px] transition-colors duration-300 ${
                    completedSteps.includes(idx) ? 'bg-success' : 'bg-border'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
