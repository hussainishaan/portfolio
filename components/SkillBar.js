"use client";

import { useEffect, useRef, useState } from "react";

export default function SkillBar({ name, level }) {
  const ref = useRef(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setFilled(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="skill" ref={ref}>
      <div className="skill-top">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div
        className="bar"
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={name}
      >
        <div className="bar-fill" style={{ width: filled ? `${level}%` : "0%" }} />
      </div>
    </div>
  );
}
