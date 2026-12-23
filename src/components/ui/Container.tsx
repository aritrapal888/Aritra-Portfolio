import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Max-width layout container enforcing consistent horizontal rhythm across sections. */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </div>
  );
}
