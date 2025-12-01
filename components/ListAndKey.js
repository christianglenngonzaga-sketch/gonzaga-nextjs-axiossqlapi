import React from "react";

const fruits = ["Apple", "Banana", "Cherry"];

const users = [
  { id: 101, name: "Alice" },
  { id: 102, name: "Bob" },
  { id: 103, name: "Charlie" },
];

const ListAndKey = () => {
  return (
    <div className="space-y-4 max-w-md mx-auto bg-gradient-to-br from-black via-slate-950 to-blue-950 p-5 rounded-2xl shadow-xl shadow-blue-900/60 text-blue-50">
      <div className="mb-3">
        <h3 className="text-lg font-semibold">Lists &amp; Keys</h3>
        <p className="text-xs text-blue-200/80">
          Rendering arrays with stable keys, themed in blue and black.
        </p>
      </div>

      <ul className="p-3 rounded-xl bg-black/60 border border-blue-500/40">
        {fruits.map((fruit, index) => (
          <li key={index} className="py-1 text-sm text-blue-100 flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] text-black font-semibold">
              {index + 1}
            </span>
            <span>{fruit}</span>
          </li>
        ))}
      </ul>

      <ul className="p-3 rounded-xl bg-black/60 border border-blue-500/40">
        {users.map((user) => (
          <li key={user.id} className="py-1 text-sm text-blue-100 flex items-center justify-between">
            <span className="text-xs text-blue-300/80">#{user.id}</span>
            <span className="font-medium">{user.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListAndKey;
