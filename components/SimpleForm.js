"use client";
import React, { useState } from "react";

export default function SimpleForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (email) => {
    // Simple regex for email validation
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Email is required");
    } else if (!validateEmail(email)) {
      setError("Invalid email format");
    } else {
      setError("");
      alert("Form submitted with email: " + email);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md bg-gradient-to-br from-black via-slate-950 to-blue-950 p-5 rounded-2xl shadow-xl shadow-blue-900/60 text-blue-50"
    >
      <label className="block text-xs font-semibold text-blue-200/80">Email</label>
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="mt-2 p-2 w-full rounded-md border border-blue-500/40 bg-black/60 text-blue-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/70"
      />
      <div className="mt-3 flex items-center space-x-2">
        <button
          type="submit"
          className="px-3 py-2 bg-blue-600 text-black rounded-md text-sm font-medium shadow-sm shadow-blue-700/80 hover:bg-blue-500 transition"
        >
          Submit
        </button>
        {error && <p className="text-xs text-red-300">{error}</p>}
      </div>
    </form>
  );
}
