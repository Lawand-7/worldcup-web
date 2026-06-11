import { ElementType, ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type CardProps<T extends ElementType> = {
  /** العنصر/المكوّن المُراد عرضه (div افتراضياً، أو Link مثلاً) */
  as?: T;
  /** تأثير توهّج عند المرور */
  hover?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

// بطاقة أساسية بأسلوب زجاجي قابلة لإعادة الاستخدام في كل الموقع.
// متعددة الأشكال: يمكن عرضها كـ div أو a/Link عبر الخاصية as.
export default function Card<T extends ElementType = "div">({
  as,
  hover = true,
  className,
  children,
  ...rest
}: CardProps<T>) {
  const Component = as || "div";
  return (
    <Component
      className={cn(
        "glass rounded-2xl shadow-card transition-all duration-300",
        hover && "hover:border-pitch-500/30 hover:shadow-glow",
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
