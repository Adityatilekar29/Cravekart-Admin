import React, { useState } from "react";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    Shield,
    Image,
    UtensilsCrossed,
} from "lucide-react";
import AuthUser from "../Auth/AuthUser";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AdminRegister = () => {

    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        full_name: "",
        role: "super admin",
        profile_image: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const { https } = AuthUser();

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!formData.username) {
            toast.error("Please enter username");
            return;
        }

        if (!formData.full_name) {
            toast.error("Please enter full name");
            return;
        }

        if (!formData.email) {
            toast.error("Please enter email");
            return;
        }

        if (!formData.password) {
            toast.error("Please enter password");
            return;
        }

        if (!formData.role) {
            toast.error("Please select role");
            return;
        }

        if (!formData.profile_image) {
            toast.error("Please select profile image");
            return;
        }

        await https.post("/register", formData).then((res) => {
            console.log(res.data);
        })

        toast.success("Admin registered successfully");

        setFormData({
            username: "",
            email: "",
            password: "",
            full_name: "",
            role: "super admin",
            profile_image: "",
        })

        navigate("/login")
    };

    return (
        <div className="h-screen w-full overflow-hidden relative flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4">

            <div className="w-full max-w-md relative z-10">

                {/* Card */}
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
                            Create your admin account
                        </p>

                    </div>

                    {/* Form */}
                    <form onSubmit={handleRegister} className="space-y-3">

                        {/* Username */}
                        <div className="relative group">
                            <User
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500"
                            />

                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Username"
                                className="w-full border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all text-sm bg-gray-50/50 placeholder:text-gray-400"
                            />
                        </div>

                        {/* Full Name */}
                        <div className="relative group">
                            <User
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500"
                            />

                            <input
                                type="text"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                placeholder="Full Name"
                                className="w-full border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all text-sm bg-gray-50/50 placeholder:text-gray-400"
                            />
                        </div>

                        {/* Email */}
                        <div className="relative group">
                            <Mail
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500"
                            />

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email"
                                className="w-full border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all text-sm bg-gray-50/50 placeholder:text-gray-400"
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
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                className="w-full border-2 border-gray-100 rounded-2xl pl-12 pr-12 py-3 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all text-sm bg-gray-50/50 placeholder:text-gray-400"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? (
                                    <Eye size={19} />
                                ) : (
                                    <EyeOff size={19} />
                                )}
                            </button>
                        </div>

                        {/* Role */}
                        <div className="relative group">
                            <Shield
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500"
                            />

                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full appearance-none border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all text-sm bg-gray-50/50 text-gray-600"
                            >
                                <option value="super admin">Super Admin</option>
                                <option value="restaurant manager">
                                    Restaurant Manager
                                </option>
                                <option value="order manager">
                                    Order Manager
                                </option>
                                <option value="support">Support</option>
                            </select>
                        </div>

                        {/* Profile Image */}
                        <div className="relative group">
                            <Image
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="file"
                                name="profile_image"
                                accept="image/*"
                                onChange={(e) => setFormData({ ...formData, profile_image: e.target.files[0] })}
                                className="w-full border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all text-sm bg-gray-50/50"
                            />
                        </div>
                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full cursor-pointer bg-gradient-to-r from-orange-500 to-orange-400 text-white py-3.5 rounded-2xl font-semibold text-sm tracking-wide hover:shadow-xl hover:shadow-orange-200/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                        >
                            Create Admin
                        </button>

                    </form>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-24 -right-24 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl -z-10 animate-pulse" />

                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl -z-10 animate-pulse" />

            </div>
        </div>
    );
};

export default AdminRegister;