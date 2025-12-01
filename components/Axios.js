"use client";
import { useEffect, useState } from "react";
import axios from "axios";

const Avatar = ({ name }) => (
  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-300 text-black flex items-center justify-center font-semibold border border-blue-200/70 shadow-sm shadow-blue-500/40">
    {name ? name.trim().charAt(0).toUpperCase() : "?"}
  </div>
);

const Axios = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const res = await axios.get("/api/users");
        setUsers(res.data || []);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gradient-to-br from-black via-slate-950 to-blue-950 rounded-2xl shadow-xl shadow-blue-900/60">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-blue-400/70 mb-1">
            Axios Demo
          </p>
          <h2 className="text-xl font-semibold text-white">User List (Axios)</h2>
        </div>
        <div className="text-xs px-3 py-1 rounded-full bg-blue-900/60 text-blue-100 border border-blue-500/40">
          {loading ? "Loading..." : `${users.length} user(s)`}
        </div>
      </div>

      {loading ? (
        <div className="text-sm text-blue-100/70">Loading...</div>
      ) : users.length === 0 ? (
        <div className="text-sm text-blue-100/70">No users found.</div>
      ) : (
        <ul className="space-y-3">
          {users.map((u) => (
            <li
              key={u.id}
              className="p-3 flex items-center justify-between rounded-xl bg-black/60 border border-blue-500/30 shadow-sm shadow-blue-900/50 hover:border-blue-400/70 hover:shadow-blue-700/80 transition"
            >
              <div className="flex items-center space-x-3">
                <Avatar name={u.name} />
                <div>
                  <div className="font-medium text-blue-50">{u.name}</div>
                  <div className="text-xs text-blue-200/80">{u.email}</div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Axios;
