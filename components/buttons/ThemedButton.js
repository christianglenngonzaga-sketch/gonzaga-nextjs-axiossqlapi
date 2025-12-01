"use client";
import React, { useContext } from "react";
import ThemeContext from "../ThemeContext";

const ThemedButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg shadow-sm focus:outline-none transition bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100"
      aria-pressed={theme === "dark"}
    >
      {theme === "light" ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM10 15a5 5 0 100-10 5 5 0 000 10zM4.22 4.22a1 1 0 011.415 0l.707.707a1 1 0 11-1.414 1.414L4.22 5.636a1 1 0 010-1.415zM15.657 15.657a1 1 0 011.415 0l.707.707a1 1 0 11-1.414 1.414l-.708-.707a1 1 0 010-1.414z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 0010.586 10.586z" />
        </svg>
      )}
      <span className="text-sm">Theme: {theme}</span>
    </button>
  );
};

export default ThemedButton;
