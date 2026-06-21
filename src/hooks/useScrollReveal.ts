import { useRef } from "react";
import { useInView, type UseInViewOptions } from "framer-motion";

/**
 * useScrollReveal — thin wrapper around framer-motion's useInView,
 * standardizing the margin/once defaults used across section components
 * so every scroll-triggered animation in the site fires at the same
 * point in the viewport.
 */
export function useScrollReveal(options?: UseInViewOptions) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-80px",
    ...options,
  });

  return { ref, inView };
}
