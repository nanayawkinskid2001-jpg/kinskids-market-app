"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const user = { name, phone, email, password };
    localStorage.setItem("kinskidUser", JSON.stringify(user));
    localStorage.setItem("kinskidLoggedIn", "yes");
    alert("Account created successfully! Welcome " + name);
    router.push("/");
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black p-4">
      <h1 className="text-2xl font-bold mb-2 text-center text-green-700">Create Account</h1>
      <p className="text-center text-sm text-gray-500 mb-4">Join KINSKID'S Market and start selling</p>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow space-y-3 max-w-md mx-auto">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required className="w-full p-3 border rounded" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp, e.g. 0241234567" required className="w-full p-3 border rounded" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required className="w-full p-3 border rounded" />

        <div className="flex border rounded overflow-hidden">
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create password" type={showPassword ? "text" : "password"} required className="w-full p-3" />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-3 bg-gray-100 text-xl">
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        <button className="w-full bg-green-700 text-white py-3 rounded font-bold">Register</button>

        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-green-700 font-bold">Login</Link>
        </p>
      </form>
    </main>
  );
}