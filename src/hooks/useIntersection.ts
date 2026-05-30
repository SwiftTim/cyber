import { useEffect, useRef } from 'react';

export function useIntersectionObserver(
    callback: (entry: IntersectionObserverEntry) => void,
    options: IntersectionObserverInit = { threshold: 0.1 }
) {
    const ref = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!ref.current) return;
        const observer = new IntersectionObserver(([entry]) => {
            callback(entry);
        }, options);
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [callback, options]);

    return ref;
}

export function useSectionVisibility(sectionId: string) {
    const ref = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!ref.current) return;
        const el = ref.current;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('visible');
                }
            },
            { threshold: 0.08 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [sectionId]);

    return ref;
}
