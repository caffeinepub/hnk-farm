import { useEffect, useRef, useState } from 'react';

export function useSequentialReveal<T extends HTMLElement = HTMLDivElement>(itemCount: number, delay: number = 200) {
  const ref = useRef<T>(null);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && visibleItems.length === 0) {
          // Start revealing items sequentially
          for (let i = 0; i < itemCount; i++) {
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, i]);
            }, i * delay);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [itemCount, delay, visibleItems.length]);

  return { ref, visibleItems };
}
