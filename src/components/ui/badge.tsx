import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-slate-800 text-slate-200 border border-slate-700",
        green: "bg-green-900/50 text-green-300 border border-green-700",
        blue: "bg-blue-900/50 text-blue-300 border border-blue-700",
        purple: "bg-purple-900/50 text-purple-300 border border-purple-700",
        red: "bg-red-900/50 text-red-300 border border-red-700",
        orange: "bg-orange-900/50 text-orange-300 border border-orange-700",
        yellow: "bg-yellow-900/50 text-yellow-300 border border-yellow-700",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
