import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const buttonVariants = cva(
  "iwf-button inline-flex items-center justify-center gap-3",
  {
    variants: {
      variant: {
        default: "iwf-button-primary",
        secondary: "iwf-button-secondary",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Button({
  asChild,
  variant,
  className,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={twMerge(buttonVariants({ variant, className }))}
      {...props}
    />
  );
}
