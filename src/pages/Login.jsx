import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UtensilsCrossed,
  User,
  Lock,
  EyeOff,
  Eye
} from "lucide-react";

import AuthUser from "../Auth/AuthUser";
import toast from "react-hot-toast";

function Login() {


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const { http } = AuthUser();

  const handleLogin = async (e) => {
    
    e.preventDefault();

    console.log("EMAIL:", email);
    console.log("PASSWORD:", password);

    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {

      const res = await http.post("/login", {
        email,
        password
      });

      console.log("LOGIN RESPONSE:", res.data);

      localStorage.setItem("admintoken", res.data.token);

      localStorage.setItem(
        "admin",
        JSON.stringify(res.data.admin)
      );

      toast.success("Login successfully");

      navigate("/admin", { replace: true });

    } catch (error) {

      console.log("LOGIN ERROR:", error.response?.data);

      toast.error(
        "Login failed"
      );
    }
  };

  return (
    <div className="h-screen w-full overflow-hidden relative flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4">

      <div className="w-full max-w-md relative z-10">

        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl shadow-orange-200/50 border border-white/50">

          {/* Header */}
          <div className="flex flex-col items-center mb-6">

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-3 rounded-2xl mb-3 shadow-lg shadow-orange-200">
              <UtensilsCrossed size={28} className="text-white" />
            </div>

            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
              Food<span className="text-orange-500">Admin</span>
            </h2>

            <p className="text-gray-400 text-sm mt-1.5 font-medium tracking-wide">
              Sign in to your admin account
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email / Username */}
            <div className="relative group">

              <User
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500"
              />

              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email or Username"
                className="w-full border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200 text-sm bg-gray-50/50 placeholder:text-gray-400"
              />

            </div>

            {/* Password */}
            <div className="relative group">

              <Lock
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full border-2 border-gray-100 rounded-2xl pl-12 pr-12 py-3 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200 text-sm bg-gray-50/50 placeholder:text-gray-400"
              />

              <button
                onClick={() => setShowPassword(!showPassword)}
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                {showPassword ? (
                  <Eye size={19} />
                ) : (
                  <EyeOff size={19} />
                )}
              </button>

            </div>

            {/* Login */}
            <button
              type="submit"
              className="w-full cursor-pointer bg-gradient-to-r from-orange-500 to-orange-400 text-white py-3.5 rounded-2xl font-semibold text-sm tracking-wide hover:shadow-xl hover:shadow-orange-200/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Sign In
            </button>

            {/* Register */}
            <div className="text-center mt-4">

              <button
                type="button"
                onClick={() => navigate("/register-admin")}
                className="text-sm cursor-pointer font-semibold text-orange-500 hover:text-orange-600 transition-colors"
              >
                Create Admin Account
              </button>

            </div>

          </form>

        </div>

        <div className="absolute -top-24 -right-24 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl -z-10 animate-pulse" />

        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl -z-10 animate-pulse" />

      </div>

    </div>
  );
}

export default Login;