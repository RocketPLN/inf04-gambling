import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "w-full min-h-10 rounded-lg border border-input bg-kartka px-3 py-2 text-sm text-atrament placeholder:text-grafit focus-visible:border-urzad",
        className
      )}
      {...props}
    />
  );
}

export { Input };
