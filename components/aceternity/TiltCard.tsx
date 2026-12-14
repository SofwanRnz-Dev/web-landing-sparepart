import React from "react";
export function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string; [key: string]: any }) {
  return <div className={className}>{children}</div>;
}
