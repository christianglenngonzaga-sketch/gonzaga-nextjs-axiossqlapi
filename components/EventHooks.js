"use client";
import React, { useState } from "react";

const EventHooks = () => {
  const [clickCount, setClickCount] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [hover, setHover] = useState(false);
  const [keyPressed, setKeyPressed] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Form submitted with input: "${inputValue}"`);
  };

  return (
    <div className="max-w-xl mx-auto p-6 rounded-2xl bg-gradient-to-br from-black via-slate-950 to-blue-950 shadow-xl shadow-blue-900/60 text-blue-50">
      <h2 className="text-lg font-semibold mb-1">Event Hooks Demonstration</h2>
      <p className="text-xs text-blue-200/80 mb-4">
        Interactive examples wired with React events, styled in a blue &amp; black theme.
      </p>

      <div className="mb-4">
        <button
          onClick={() => setClickCount(clickCount + 1)}
          className="px-3 py-2 rounded-lg bg-blue-600 text-black font-medium shadow-sm shadow-blue-700/70 hover:bg-blue-500 transition"
        >
          Click me ({clickCount})
        </button>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold text-blue-200/80">Type something</label>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="mt-2 p-2 rounded-md border border-blue-500/40 bg-black/50 text-blue-50 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/70"
        />
      </div>

      <div className="mb-4">
        <form onSubmit={handleSubmit}>
          <button
            type="submit"
            className="px-3 py-2 rounded-lg bg-blue-500 text-black font-medium shadow-sm shadow-blue-700/70 hover:bg-blue-400 transition"
          >
            Submit Form
          </button>
        </form>
      </div>

      <div className="mb-3">
        <div
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className={`w-48 h-12 mb-2 rounded-xl cursor-pointer border text-xs tracking-wide flex items-center justify-center transition ${
            hover
              ? "bg-blue-500/20 border-blue-400 text-blue-100"
              : "bg-black/40 border-blue-500/40 text-blue-300/80"
          }`}
        >
          Hover over me
        </div>
      </div>

      <div>
        <input
          placeholder="Press any key"
          onKeyDown={(e) => setKeyPressed(`Key Down: ${e.key}`)}
          onKeyUp={(e) => setKeyPressed(`Key Up: ${e.key}`)}
          className="p-2 rounded-md border border-blue-500/40 bg-black/50 text-blue-50 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/70"
        />
        <p className="mt-2 text-xs text-blue-200/80">{keyPressed}</p>
      </div>
    </div>
  );
};

export default EventHooks;
