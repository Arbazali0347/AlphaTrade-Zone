import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "../Context/useAdmin";
import toast from "react-hot-toast";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login, token } = useAdmin();

  useEffect(() => {
    if (token) {
      navigate("/dashboard");
    }
  }, [token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Context waala login function call kar rahe hain
      const result = await login(email, password);

      if (result.success) {
        toast.success(result.message || "Welcome back, Admin");
        navigate("/dashboard");
      } else {
        toast.error(result.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (token) return null;

  return (
    <div className="min-h-screen bg-[#070B14] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#60A5FA]/[0.08] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-sm w-full relative">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-white tracking-tight">
            Trade Alpha <span className="text-[#93C5FD]">Zone</span>
          </h1>
          <p className="text-gray-500 text-xs mt-2">Sign in to manage your website</p>
        </div>

        <div className="h-px w-full mb-8 bg-[repeating-linear-gradient(90deg,rgba(147,197,253,0.3)_0px,rgba(147,197,253,0.3)_6px,transparent_6px,transparent_12px)]" />

        <div className="bg-[#0B1222] rounded-2xl border border-white/[0.08] p-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-gray-500 ml-0.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full bg-[#070B14] border border-white/[0.08] text-white pl-10 pr-3.5 py-3 rounded-xl text-sm focus:outline-none focus:border-[#93C5FD]/60 transition-all placeholder:text-gray-700"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-gray-500 ml-0.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#070B14] border border-white/[0.08] text-white pl-10 pr-11 py-3 rounded-xl text-sm focus:outline-none focus:border-[#93C5FD]/60 transition-all placeholder:text-gray-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#93C5FD] text-[#070B14] py-3 rounded-xl font-semibold text-sm hover:bg-[#7DB5FC] disabled:opacity-50 active:scale-[0.98] transition-all mt-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign in <LogIn size={15} />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[11px] text-gray-700 mt-6">
          &copy; {new Date().getFullYear()} Trade Alpha Zone. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;