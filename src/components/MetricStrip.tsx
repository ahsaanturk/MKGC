"use client";

import { useEffect, useRef, useState } from "react";

const format = new Intl.NumberFormat("en-PK");

function Count({ value }: { value: number }) {
  const element = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!element.current || !value || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;

      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.max(0, Math.min(1, (now - start) / 650));
        setDisplay(motion.matches ? value : Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1 && !motion.matches) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.3 });

    observer.observe(element.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <>
    <span className="mk-sr-only">{format.format(value)}</span>
    <span ref={element} aria-hidden="true">{format.format(display)}</span>
  </>;
}

export default function MetricStrip({ metrics }: { metrics: { label: string; value: number }[] }) {
  return <dl className="mk-metrics">
    {metrics.map(({ label, value }) => <div key={label}>
      <dt>{label}</dt>
      <dd><Count key={value} value={value} /></dd>
    </div>)}
  </dl>;
}
