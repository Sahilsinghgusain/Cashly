import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import React from 'react';
export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await API.post("/auth/register", form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-black via-gray-900 to-black">
      <div className="backdrop-blur-lg bg-white/5 border border-white/10 shadow-2xl rounded-2xl p-10 w-100">
        <h2 className="text-3xl font-semibold text-center text-white mb-6">
          Create Account
        </h2>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          {["name", "email", "password", "confirmPassword"].map((field) => (
            <div key={field}>
              <label className="text-gray-400 text-sm capitalize">
                {field}
              </label>
              <input
                type={field.toLowerCase().includes("password") ? "password" : "text"}
                name={field}
                onChange={handleChange}
                required
                className="mt-1 w-full bg-white/10 border border-white/20 text-white p-3 rounded-lg outline-none focus:border-white/40"
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition"
          >
            Signup
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{" "}
          <Link to="/" className="text-white hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}