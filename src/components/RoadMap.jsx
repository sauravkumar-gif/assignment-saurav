"use client";

import { useEffect, useRef, useState } from "react";

export default function Page() {
  const pathRef = useRef(null);
  const [points, setPoints] = useState([]);

  const roadmap = [
    { id: 1, title: "LAP 01", subtitle: "Speed Zone", progress: 10 },
    { id: 2, title: "LAP 02", subtitle: "Acceleration Zone", progress: 28 },
    { id: 3, title: "LAP 03", subtitle: "Technical Section", progress: 50, active: true },
    { id: 4, title: "LAP 04", subtitle: "High Speed Zone", progress: 72 },
    { id: 5, title: "LAP 05", subtitle: "Final Corner", progress: 92 },
  ];

  useEffect(() => {
    const update = () => {
      const path = pathRef.current;
      if (!path) return;

      const len = path.getTotalLength();

      const data = roadmap.map((item) => {
        const p = path.getPointAtLength(len * (item.progress / 100));

        return {
          ...item,
          x: p.x,
          y: p.y,
        };
      });

      setPoints(data);
    };

    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section className="roadmap">
      <svg
        viewBox="0 0 1000 220"
        preserveAspectRatio="none"
        className="svg"
      >
        {/* Gradient */}
        <defs>
          <linearGradient
            id="redGlow"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="34.61%"
              stopColor="rgb(196,5,4)"
              stopOpacity="0.156"
            />
            <stop
              offset="96.71%"
              stopColor="rgb(0,0,0)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* Dashed Line */}
        <path
          d="M0 110
             C120 100 160 110 240 100
             C340 90 420 95 500 80
             C620 70 690 80 760 60
             C850 40 930 20 1000 25"
          fill="none"
          stroke="#C40504"
          strokeWidth="2"
          strokeDasharray="7 7"
          ref={pathRef}
        />

        {/* Gradient Fill */}
        <path
          d="M0 110
             C120 100 160 110 240 100
             C340 90 420 95 500 80
             C620 70 690 80 760 60
             C850 40 930 20 1000 25
             L1000 220
             L0 220 Z"
          fill="url(#redGlow)"
        />
      </svg>

      {points.map((item) => (
        <div
          key={item.id}
          className={`marker ${item.active ? "active" : ""}`}
          style={{
            left: `${item.x / 10}%`,
            top: `${item.y}px`,
          }}
        >
          <div className="dot"></div>

          <div className="line"></div>

          <div className="text">
            <h4 className="text-[14px] font-bold  dark:text-[#fff] text-[#000]">{item.title}</h4>
            <span className="text-[12px]  dark:text-[#8b8b8b] text-[#000]">{item.subtitle}</span>
          </div>
        </div>
      ))}
    </section>
  );
}