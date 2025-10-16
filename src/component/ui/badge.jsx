// import * as React from "react";
// import { Slot } from "@radix-ui/react-slot";
// import { badgeVariants } from "./badgeVariants";

// // Vérification des imports : Suppression des imports inutilisés
// import { cn } from "./utils";

// function Badge({ className, variant, asChild = false, ...props }) {
//   const Comp = asChild ? Slot : "span";

//   return (
//     <Comp
//       data-slot="badge"
//       className={cn(badgeVariants({ variant }), className)}
//       {...props}
//     />
//   );
// }

// // Exportation des composants pour une utilisation externe
// export { Badge };

import * as React from "react";
import { cn } from "./Utils";

const badgeVariants = {
  default:
    "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
  secondary:
    "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
  destructive:
    "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
  outline:
    "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
};

function Badge({ className, variant = "default", asChild = false, ...props }) {
  // Si asChild est true, on rend les enfants directement sans wrapper
  if (asChild && React.Children.count(props.children) === 1) {
    const child = React.Children.only(props.children);
    return React.cloneElement(child, {
      className: cn(
        "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
        badgeVariants[variant],
        className
      ),
      "data-slot": "badge",
      ...props,
    });
  }

  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
