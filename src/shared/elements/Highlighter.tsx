// Adapted from Magic UI Highlighter (MIT).
// https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/highlighter.tsx
import { useEffect, useRef, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { annotate } from "rough-notation";
import type { RoughAnnotationType } from "rough-notation/lib/model";
import "./highlighter.css";

type HighlighterProps = {
  children: ReactNode;
  action?: RoughAnnotationType;
  color?: string;
  isView?: boolean;
};

export default function Highlighter({
  children,
  action = "highlight",
  color = "#ffd1dc",
  isView = false,
}: HighlighterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reducedMotion = useReducedMotion();
  const visible = !isView || inView;

  useEffect(() => {
    const element = ref.current;
    if (!element || !visible) return;

    const annotation = annotate(element, {
      type: action,
      color,
      strokeWidth: 1.5,
      iterations: 2,
      padding: 7,
      animate: !reducedMotion,
      animationDuration: 600,
    });
    annotation.show();

    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => {
          annotation.hide();
          annotation.show();
        })
      : undefined;
    observer?.observe(element);

    return () => {
      observer?.disconnect();
      annotation.remove();
    };
  }, [action, color, reducedMotion, visible]);

  return <span className="magic-highlighter" ref={ref}>{children}</span>;
}
