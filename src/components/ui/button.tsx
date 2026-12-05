import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-normal rounded-[30px] px-[30px] py-3 text-center text-base font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:opacity-20 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed",
        destructive: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed",
        outline: "border border-primary bg-background text-primary hover:bg-secondary active:bg-secondary",
        secondary: "border border-primary bg-background text-primary hover:bg-secondary active:bg-secondary",
        ghost: "border border-primary bg-background text-primary hover:bg-secondary active:bg-secondary",
        link: "min-h-0 rounded-sm bg-transparent p-0 text-accent underline underline-offset-4 hover:bg-transparent hover:text-accent-hover active:bg-transparent",
      },
      size: {
        default: "h-auto",
        sm: "h-auto",
        lg: "h-auto",
        icon: "h-12 w-12 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const elementRef = React.useRef<HTMLButtonElement | null>(null);
    const [multiline, setMultiline] = React.useState(false);
    React.useLayoutEffect(() => {
      const element = elementRef.current;
      if (!element) return;
      const measure = () => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const lines = new Set<number>();
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (!node.textContent?.trim() || node.parentElement?.closest('svg')) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const rect of range.getClientRects()) {
            if (rect.width > 0 && rect.height > 0) lines.add(Math.round(rect.top + rect.height / 2));
          }
        }
        setMultiline(lines.size > 1);
      };
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(element);
      return () => observer.disconnect();
    }, [props.children]);
    const setRef = React.useCallback((element: HTMLButtonElement | null) => {
      elementRef.current = element;
      if (typeof ref === 'function') ref(element);
      else if (ref) ref.current = element;
    }, [ref]);
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn('assessment-button', buttonVariants({ variant, size, className }))} ref={setRef} data-multiline={multiline} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
