import { useEffect, useState, type RefObject } from "react";

/** True once `ref` has been at least `threshold` visible; stays true afterwards. */
export const useInView = (ref: RefObject<Element | null>, threshold = 0.5) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold, inView]);

  return inView;
};
