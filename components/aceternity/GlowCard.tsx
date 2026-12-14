import React from "react";
export function GlowCard({ children, className = "" }: { children: React.ReactNode; className?: string; [key: string]: any }) {
  return <div className={className}>{children}</div>;
}
