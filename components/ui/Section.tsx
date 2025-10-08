import React from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  subtitle,
  children,
  className,
}: {
  id?: string;
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("section", className)}>
      <div className="container">
        {title && (
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            {subtitle && (
              <p className="mt-2 text-stone-600 text-sm">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
