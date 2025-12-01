"use client";
import React, { useState, useEffect } from "react";

export default function ConditionalDemo() {
  const [visibleCount, setVisibleCount] = useState(false); // default for desktop

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;

      if (width >= 1024) {
        console.log("desktop view");
        setVisibleCount(false);
      } else {
        setVisibleCount(true);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        visibleCount ? "bg-gradient-to-br from-blue-900 via-black to-blue-800" : "bg-black"
      }`}
    >
      <div className="max-w-md w-full mx-4 rounded-2xl border border-blue-500/40 bg-black/80 shadow-2xl shadow-blue-900/50 p-8 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-blue-400/80 mb-3">
          Conditional Demo
        </p>
        <h1 className="text-2xl font-semibold text-white mb-2">
          {visibleCount ? "Mobile / Tablet View" : "Desktop View"}
        </h1>
        <p className="text-sm text-blue-100/70 mb-6">
          Resize the window to see this card switch between layouts. The background adapts
          between a deep blue gradient and pure black.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/40 bg-blue-900/40 text-xs font-medium text-blue-100">
          <span className="inline-block h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
          <span>Viewport: {visibleCount ? "Compact" : "Wide"}</span>
        </div>
      </div>
    </div>
  );
}
