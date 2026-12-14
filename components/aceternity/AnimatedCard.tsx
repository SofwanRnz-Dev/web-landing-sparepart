import React from "react";
export function AnimatedCard({ children, className = "" }: { children: React.ReactNode; className?: string; [key: string]: any }) {
  return <div className={className}>{children}</div>;
}
