import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary";

/** 寸法・文字・枠線幅・フォーカス表示などは全バリアント共通。違いは色（背景・枠線・発光）だけ */
const baseClass =
  "inline-flex h-11 min-w-44 items-center justify-center gap-2 rounded-lg border px-5 text-sm font-semibold tracking-wide whitespace-nowrap transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-night active:translate-y-px [&>svg]:size-[18px] [&>svg]:shrink-0";

const variantClass: Record<Variant, string> = {
  primary:
    "border-cyan-300 bg-cyan-300 text-white shadow-sm hover:border-cyan-200 hover:bg-cyan-200 hover:shadow-md",
  secondary:
    "border-line-strong bg-white text-slate-200 shadow-sm hover:border-cyan-300/50 hover:bg-cyan-400/5 hover:text-cyan-200 active:bg-cyan-400/10",
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  /** 文字の左に置くアイコン（サイズは 18px にそろえる） */
  icon?: ReactNode;
  className?: string;
};

/** ヒーローなどで並べるリンクボタン。primary / secondary で色だけを切り替える */
export function ButtonLink({ variant = "secondary", icon, className, children, ...props }: Props) {
  return (
    <Link {...props} className={`${baseClass} ${variantClass[variant]}${className ? ` ${className}` : ""}`}>
      {icon}
      {children}
    </Link>
  );
}
