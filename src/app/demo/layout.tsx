"use client";

import DemoShell from "@/components/layout/DemoShell";
import { usePathname } from "next/navigation";

function getStepFromPath(pathname: string): number {
  if (pathname === "/demo") return 1;
  if (pathname === "/demo/decisions") return 2;
  if (pathname === "/demo/adjudicate") return 3;
  if (pathname === "/demo/outcomes") return 4;
  return 1;
}

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentStep = getStepFromPath(pathname);

  return <DemoShell currentStep={currentStep}>{children}</DemoShell>;
}
