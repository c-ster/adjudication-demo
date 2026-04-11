"use client";

import { ReactNode } from "react";
import TopBar from "./TopBar";
import StepIndicator from "./StepIndicator";

interface DemoShellProps {
  currentStep: number;
  children: ReactNode;
}

export default function DemoShell({ currentStep, children }: DemoShellProps) {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <TopBar />
      <StepIndicator currentStep={currentStep} />
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}
