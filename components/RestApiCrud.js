"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

const RestApiCrud = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  const Avatar = ({ name }) => (
    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-300 text-black flex items-center justify-center font-semibold border border-blue-200/70 shadow-sm shadow-blue-500/40">
      {getInitials(name)}
    </div>
  );

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/users");
      setUsers(res.data || []);
    } catch (err) {
      console.error("Error fetching users:", err);
      setMessage({ type: "error", text: "Failed to load users." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ name: "", email: "" });
    setEditingId(null);
  };

  const addUser = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      setMessage({ type: "error", text: "Name and email are required." });
      return;
    }
    if (!validateEmail(form.email)) {
      setMessage({ type: "error", text: "Please enter a valid email." });
      return;
    }
    setLoading(true);
    try {
      await axios.post("/api/users", form);
      setMessage({ type: "success", text: "User added." });
      resetForm();
      await loadUsers();
    } catch (err) {
      console.error("Error adding user:", err);
      setMessage({ type: "error", text: "Failed to add user." });
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      setMessage({ type: "error", text: "Name and email are required." });
      return;
    }
    if (!validateEmail(form.email)) {
      setMessage({ type: "error", text: "Please enter a valid email." });
      return;
    }
    setLoading(true);
    try {
      await axios.put(`/api/users/${editingId}`, form);
      setMessage({ type: "success", text: "User updated." });
      resetForm();
      await loadUsers();
    } catch (err) {
      console.error("Error updating user:", err);
      setMessage({ type: "error", text: "Failed to update user." });
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    setLoading(true);
    try {
      await axios.delete(`/api/users/${id}`);
      setMessage({ type: "success", text: "User deleted." });
      await loadUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
      setMessage({ type: "error", text: "Failed to delete user." });
    } finally {
      setLoading(false);
    }
  };

  const editUser = (user) => {
    setForm({ name: user.name, email: user.email });
    setEditingId(user.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gradient-to-br from-black via-slate-950 to-blue-950 rounded-2xl shadow-2xl shadow-blue-900/70">
      <div className="mb-6 rounded-xl overflow-hidden border border-blue-500/40">
        <div className="bg-gradient-to-r from-blue-700 via-blue-900 to-black p-6 text-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Users</h2>
              <p className="text-sm text-blue-100/80">Manage users — add, edit or remove from DB.</p>
            </div>
            <div className="text-xs bg-black/40 px-3 py-1 rounded-full border border-blue-300/60">
              {users.length} user(s)
            </div>
          </div>
        </div>
      </div>

      {message && (
        <div
          className={`mb-4 p-3 rounded-md text-xs shadow-sm border ${
            message.type === "success"
              ? "bg-blue-900/40 text-blue-100 border-blue-500/60"
              : "bg-black/60 text-red-300 border-red-500/60"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="bg-black/70 border border-blue-500/40 shadow rounded-lg p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-1">
            <label className="block text-xs font-semibold text-blue-200/80">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full name"
              className="mt-2 block w-full rounded-lg border-blue-500/40 shadow-sm focus:ring-2 focus:ring-blue-500/70 p-3 bg-black/60 text-blue-50 text-sm"
            />
          </div>
          <div className="md:col-span-1">
            <label className="block text-xs font-semibold text-blue-200/80">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="email@example.com"
              type="email"
              className="mt-2 block w-full rounded-lg border-blue-500/40 shadow-sm focus:ring-2 focus:ring-blue-500/70 p-3 bg-black/60 text-blue-50 text-sm"
            />
          </div>
          <div className="md:col-span-1 flex items-center space-x-3 justify-end">
            <button
              onClick={editingId ? updateUser : addUser}
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-blue-400/60 text-sm font-medium rounded-lg text-black bg-blue-500 hover:bg-blue-400 disabled:opacity-60 shadow-sm shadow-blue-700/80"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" />
              </svg>
              {editingId ? "Update" : "Add"}
            </button>
            <button
              onClick={resetForm}
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-blue-500/50 text-sm font-medium rounded-lg text-blue-100 bg-black/60 hover:bg-blue-950/70 disabled:opacity-60"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="bg-black/70 border border-blue-500/40 shadow rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-blue-50">User List</h3>
          <div className="text-xs px-3 py-1 rounded-full bg-blue-900/50 text-blue-100 border border-blue-400/60">
            {loading ? "Loading..." : `${users.length} user(s)`}
          </div>
        </div>

        <ul className="space-y-3">
          {users.map((u) => (
            <li
              key={u.id}
              className="py-3 px-3 flex items-center justify-between bg-black/60 border border-blue-500/40 rounded-lg hover:shadow-md hover:shadow-blue-800/70 transition transform hover:-translate-y-0.5"
            >
              <div className="flex items-center space-x-4">
                <Avatar name={u.name} />
                <div>
                  <div className="font-medium text-blue-50">{u.name}</div>
                  <div className="text-sm text-blue-200/80">{u.email}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => editUser(u)}
                  className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium text-blue-100 hover:bg-blue-900/60 border border-blue-400/60"
                  title="Edit"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M17.414 2.586a2 2 0 010 2.828L8.414 14.414 5 15l.586-3.414L14.586 2.586a2 2 0 012.828 0z" />
                  </svg>
                </button>
                <button
                  onClick={() => deleteUser(u.id)}
                  className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium text-red-300 hover:bg-red-900/40 border border-red-500/60"
                  title="Delete"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v1h12V4a2 2 0 00-2-2H6zm-1 6a1 1 0 011 1v7a2 2 0 002 2h4a2 2 0 002-2V9a1 1 0 112 0v7a4 4 0 01-4 4H8a4 4 0 01-4-4V9a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
          {!loading && users.length === 0 && (
            <li className="py-6 text-center text-sm text-blue-200/80">No users found.</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default RestApiCrud;
