"use client";
import React, { useState, useEffect } from "react";

const fruits = [
  "Apple",
  "Banana",
  "Orange",
  "Mango",
  "Pineapple",
  "Grape",
  "Strawberry",
  "Watermelon",
  "Peach",
  "Cherry",
];

const UseEffectComponent = () => {
  const [visibleCount, setVisibleCount] = useState(4); // default for desktop

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;

      if (width >= 1024) {
        console.log("desktop view");
        setVisibleCount(4);
      } else if (width >= 768) {
        console.log("tablet view");
        setVisibleCount(10);
      } else {
        console.log("mobile view");
        setVisibleCount(6);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  return (
    <div className="max-w-lg bg-white rounded-lg shadow-sm p-4">
      <h3 className="text-lg font-semibold">Fruits List</h3>
      <ul className="mt-2 list-disc list-inside">
        {fruits.slice(0, visibleCount).map((fruit, i) => (
          <li key={i}>{fruit}</li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-gray-500">Showing {visibleCount} fruits based on window size.</p>
    </div>
  );
};

export default UseEffectComponent;
