"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatProps {
  target: number;
  suffix: string;
  label: string;
}

function AnimatedStat({ target, suffix, label }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center py-6 px-4">
      <span className="font-display font-bold text-5xl md:text-6xl text-charcoal">{count}{suffix}</span>
      <p className="text-charcoal/70 text-sm mt-1 tracking-wide">{label}</p>
    </div>
  );
}

export default function StatsBar() {
  const stats = [
    { target: 500, suffix: "+", label: "Brides Served" },
    { target: 3, suffix: "", label: "Locations in Karachi" },
    { target: 15, suffix: "+", label: "Years of Excellence" },
    { target: 50, suffix: "+", label: "Premium Services" },
  ];

  return (
    <section className="bg-gold">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-charcoal/10">
          {stats.map((stat) => (
            <AnimatedStat key={stat.label} target={stat.target} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
