import * as React from "react";
import { cn } from "./Utils";

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  const Comp = "div";

  return (
    <Comp
      data-slot="separator-root"
      orientation={orientation}
      aria-hidden={decorative}
      className={cn(
        "bg-border shrink-0",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className
      )}
      {...props}
    />
  );
}

export { Separator };
