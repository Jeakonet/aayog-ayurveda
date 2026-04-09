import { cn } from "@/lib/utils";
import { type VariantProps, cva } from "class-variance-authority";
import { forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-elevated hover:opacity-90 hover:shadow-soft hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground shadow-subtle hover:shadow-elevated hover:-translate-y-0.5",
        ghost: "text-foreground hover:bg-muted hover:text-foreground",
        outline:
          "border border-border bg-card text-foreground hover:bg-muted hover:border-primary/50",
        hero: "bg-primary text-primary-foreground text-lg shadow-elevated hover:opacity-90 hover:-translate-y-1 hover:shadow-soft active:translate-y-0 font-semibold",
        "hero-outline":
          "border-2 border-primary/70 text-primary bg-transparent text-lg hover:bg-primary/10 hover:-translate-y-1",
        destructive:
          "bg-destructive text-destructive-foreground hover:opacity-90",
        link: "text-primary underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-9 rounded-[10px] px-4 text-sm",
        md: "h-11 rounded-[12px] px-6 text-base",
        lg: "h-13 rounded-[14px] px-8 text-lg",
        xl: "h-15 rounded-[16px] px-10 text-xl",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
