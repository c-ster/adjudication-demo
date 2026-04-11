"use client";

import { STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="h-12 bg-navy-900/50 border-b border-navy-700 flex items-center justify-center px-4 shrink-0">
      <div className="flex items-center gap-2 sm:gap-4">
        {STEPS.map((step, idx) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;
          const isClickable = step.id <= currentStep;

          return (
            <div key={step.id} className="flex items-center gap-2 sm:gap-4">
              {idx > 0 && (
                <div
                  className={cn(
                    "w-8 sm:w-12 h-px",
                    isCompleted ? "bg-tech-cyan" : "bg-navy-600"
                  )}
                />
              )}
              {isClickable ? (
                <Link href={step.path} className="flex items-center gap-2">
                  <StepBadge
                    number={step.id}
                    isActive={isActive}
                    isCompleted={isCompleted}
                  />
                  <span
                    className={cn(
                      "text-xs font-medium hidden md:block",
                      isActive
                        ? "text-tech-cyan"
                        : isCompleted
                        ? "text-slate-300"
                        : "text-slate-500"
                    )}
                  >
                    {step.label}
                  </span>
                </Link>
              ) : (
                <div className="flex items-center gap-2">
                  <StepBadge
                    number={step.id}
                    isActive={false}
                    isCompleted={false}
                  />
                  <span className="text-xs font-medium text-slate-600 hidden md:block">
                    {step.label}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StepBadge({
  number,
  isActive,
  isCompleted,
}: {
  number: number;
  isActive: boolean;
  isCompleted: boolean;
}) {
  return (
    <div
      className={cn(
        "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
        isActive && "bg-tech-cyan text-white glow-cyan",
        isCompleted && "bg-tech-cyan/30 text-tech-cyan border border-tech-cyan/50",
        !isActive && !isCompleted && "bg-navy-700 text-slate-500 border border-navy-600"
      )}
    >
      {isCompleted ? (
        <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        number
      )}
    </div>
  );
}
