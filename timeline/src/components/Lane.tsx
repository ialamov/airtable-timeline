import React from "react";
export function Lane({ children, ...props }: { children: React.ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  return <div className="tl-lane" {...props}>{children}</div>;
}