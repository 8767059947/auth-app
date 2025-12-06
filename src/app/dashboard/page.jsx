"use client"; // because logout & toast are client-side actions
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import jwt from "jsonwebtoken";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await fetch("/api/verify-token", { cache: "no-store" });
        if (!res.ok) {
          router.push("/login");
          return;
        }
        const data = await res.json();
        setUser(data.user);
      } catch {
        router.push("/login");
      }
    };
    verifyUser();
  }, [router]);

  const handleLogout = async () => {
    try {
      await axios.post("/api/logout");
      toast.success("Logged out successfully 👋");
      router.push("/login");
    } catch (err) {
      toast.error("Logout failed, try again.");
    }
  };

  if (!user)
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400">
        <div className="text-center animate-pulse">
          Loading your dashboard...
        </div>
      </main>
    );

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-gray-100 p-6">
      <div className="bg-gray-900/70 backdrop-blur-md border border-gray-800 shadow-lg rounded-2xl w-full max-w-lg text-center py-10 px-8">
        <h1 className="text-4xl font-bold text-teal-400 mb-3">
          Welcome, {user.name} 👋
        </h1>
        <p className="text-gray-400 text-sm mb-8">
          You are logged in as{" "}
          <span className="text-teal-300">{user.email}</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 transition-all text-white px-6 py-2 rounded-md font-semibold"
          >
            Logout
          </button>

          <button
            onClick={() => toast("This is your dashboard 🚀")}
            className="bg-teal-500 hover:bg-teal-600 transition-all text-white px-6 py-2 rounded-md font-semibold"
          >
            Show Toast
          </button>
        </div>
      </div>
    </main>
  );
}
