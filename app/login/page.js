"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem("kinskidUser") || "null");

    if (!saved) {
      alert("No account found. Please register first.");
      router.push("/register");
      return;
    }

    if (saved.email === email && saved.password === password) {
      localStorage.setItem("kinskidLoggedIn", "yes");
      alert("Welcome back " + saved.name);
      router.push("/");
    } else {
      alert("Wrong email or password");
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black p-4">
      <h1 className="text-2xl font-bold mb-2 text-center text-green-700">Login</h1>
      <p className="text-center text-sm text-gray-500 mb-4">Welcome back to KINSKID'S Market</p>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow space-y-3 max-w-md mx-auto">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required className="w-full p-3 border rounded" />

        <div className="flex border rounded overflow-hidden">
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type={showPassword ? "text" : "password"} required className="w-full p-3" />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-3 bg-gray-100 text-xl">
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        <p className="text-right text-sm">
          <Link href="/forgot-password" className="text-green-700 font-bold">Forgot password?</Link>
        </p>

        <button className="w-full bg-green-700 text-white py-3 rounded font-bold">Login</button>

        <p className="text-center text-sm">
          New here?{" "}
          <Link href="/register" className="text-green-700 font-bold">Register</Link>
        </p>
      </form>
    </main>
  );
}