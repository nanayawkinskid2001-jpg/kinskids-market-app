"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem("kinskidUser") || "null");

    if (!saved || saved.email !== email) {
      alert("No account found with this email");
      return;
    }

    saved.password = newPassword;
    localStorage.setItem("kinskidUser", JSON.stringify(saved));
    alert("Password changed successfully. Login with your new password.");
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black p-4">
      <h1 className="text-2xl font-bold mb-2 text-center text-green-700">Forgot Password</h1>
      <p className="text-center text-sm text-gray-500 mb-4">Enter your email and create a new password</p>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow space-y-3 max-w-md mx-auto">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your account email" type="email" required className="w-full p-3 border rounded" />

        <div className="flex border rounded overflow-hidden">
          <input value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New password" type={showPassword ? "text" : "password"} required className="w-full p-3" />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-3 bg-gray-100 text-xl">
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        <button className="w-full bg-green-700 text-white py-3 rounded font-bold">Change Password</button>

        <p className="text-center text-sm">
          Remember it now?{" "}
          <Link href="/login" className="text-green-700 font-bold">Login</Link>
        </p>
      </form>
    </main>
  );
}