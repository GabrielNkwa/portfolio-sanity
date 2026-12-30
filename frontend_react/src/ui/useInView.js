import { useEffect, useRef, useState } from 'react';

// True once the element has scrolled into view; it stays true, so entrances play once.
const useInView = (rootMargin = '0px 0px -15% 0px') => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin });
    observer.observe(el);
    return () => observer.disconnect();
  }, [seen, rootMargin]);

  return [ref, seen];
};

export default useInView;
