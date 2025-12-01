"use client";
import React, { useState, useCallback } from "react";

const UseCallbackComponent = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((c) => c - 1);
  }, []);

  return (
    <div className="max-w-sm bg-white rounded-lg shadow-sm p-4">
      <p className="text-sm">Count: {count}</p>
      <button onClick={increment} className="mt-2 px-3 py-1 bg-indigo-600 text-white rounded-md">Increment</button>
    </div>
  );
};

export default UseCallbackComponent;
