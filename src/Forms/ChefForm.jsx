import React from "react";
import { X } from "lucide-react";
import AuthUser from "../Auth/AuthUser";

const ChefForm = ({ showModal, setShowModal, chefData, setChefData, setIsRefresh }) => {

    if (!showModal) return null;


    const { https } = AuthUser();


    const SaveChef = async (e) => {
        e.preventDefault();
        try {
            if (chefData._id) {
                await https.put("/chef/update", chefData).then((res) => {
                    setChefData(res.data)
                })
                setIsRefresh((prev) => prev + 1)
            } else {
                await https.post("/chef/store", chefData).then((res) => {
                    setChefData(res.data)
                })
                setIsRefresh((prev) => prev + 1)
            }
            setShowModal(false)

        } catch (error) {
            console.log("error", error);

        }
    }


    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">

            {/* Modal */}
            <div className="bg-gray-50 w-full max-w-6xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">

                {/* Header */}
                <div className="bg-white px-8 py-5 border-b border-gray-200 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Add Chef
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">
                            Add a new chef to your kitchen team
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowModal(false)}
                        className="text-gray-400 hover:text-gray-700 cursor-pointer transition"
                    >
                        <X size={27} />
                    </button>
                </div>


                {/* Scroll Body */}
                <div className="p-7 overflow-y-auto">

                    <form onSubmit={SaveChef} id="chefForm">

                        {/* Personal Information */}
                        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-7 mb-6">

                            <div className="flex items-center gap-3 mb-7">
                                <div className="w-1.5 h-8 bg-orange-500 rounded-full"></div>

                                <h3 className="text-xl font-bold text-gray-800">
                                    Chef Information
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                                {/* First Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        First Name <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text" value={chefData.first_name} onChange={(e) => setChefData({ ...chefData, first_name: e.target.value })}
                                        placeholder="Enter first name"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                        required
                                    />
                                </div>


                                {/* Last Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Last Name <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text" value={chefData.last_name} onChange={(e) => setChefData({ ...chefData, last_name: e.target.value })}
                                        placeholder="Enter last name"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                        required
                                    />
                                </div>


                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="email" value={chefData.email} onChange={(e) => setChefData({ ...chefData, email: e.target.value })}
                                        placeholder="chef@example.com"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                        required
                                    />
                                </div>


                                {/* Phone */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Phone Number <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="tel" value={chefData.phone} onChange={(e) => setChefData({ ...chefData, phone: e.target.value })}
                                        placeholder="Enter phone number"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                        required
                                    />
                                </div>

                            </div>
                        </div>


                        {/* Work Information */}
                        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-7 mb-6">

                            <div className="flex items-center gap-3 mb-7">
                                <div className="w-1.5 h-8 bg-blue-500 rounded-full"></div>

                                <h3 className="text-xl font-bold text-gray-800">
                                    Work Information
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                                {/* Specialty */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Specialty <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text" value={chefData.specialty} onChange={(e) => setChefData({ ...chefData, specialty: e.target.value })}
                                        placeholder="e.g. North Indian"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                        required
                                    />
                                </div>


                                {/* Experience */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Experience (Years) <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="number" value={chefData.experience_years} onChange={(e) => setChefData({ ...chefData, experience_years: e.target.value })}
                                        placeholder="e.g. 5"
                                        min="0"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                        required
                                    />
                                </div>


                                {/* Shift */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Shift Timing
                                    </label>

                                    <select value={chefData.shift_timing} onChange={(e) => setChefData({ ...chefData, shift_timing: e.target.value })}
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                    >
                                        <option value="">Select Shift</option>
                                        <option value="Morning">Morning</option>
                                        <option value="Evening">Evening</option>
                                        <option value="Night">Night</option>
                                    </select>
                                </div>


                                {/* Status */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Status
                                    </label>

                                    <select value={chefData.is_active} onChange={(e) => setChefData({ ...chefData, is_active: e.target.value })}
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                    >
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Rating
                                    </label>

                                    <input
                                        type="number" value={chefData.rating} onChange={(e) => setChefData({ ...chefData, rating: e.target.value })}
                                        placeholder="4.6"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Total Orders Prepared
                                    </label>

                                    <input
                                        type="number" value={chefData.total_orders_prepared} onChange={(e) => setChefData({ ...chefData, total_orders_prepared: e.target.value })}
                                        placeholder="5"
                                        min="0"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                                        required
                                    />
                                </div>

                            </div>
                        </div>


                        {/* Profile */}
                        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-7">

                            <div className="flex items-center gap-3 mb-7">
                                <div className="w-1.5 h-8 bg-green-500 rounded-full"></div>

                                <h3 className="text-xl font-bold text-gray-800">
                                    Profile Image
                                </h3>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Chef Photo
                                </label>

                                <input onChange={(e) => setChefData({ ...chefData, profile_image: e.target.files[0] })}
                                    type="file"
                                    accept="image/*"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-pointer
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-lg file:border-0
                  file:bg-orange-50 file:text-orange-600
                  file:font-semibold hover:file:bg-orange-100"
                                />
                            </div>

                        </div>

                    </form>
                </div>


                {/* Fixed Footer */}
                <div className="bg-white border-t border-gray-200 px-8 py-5 flex justify-end gap-4">

                    <button
                        type="button"
                        onClick={() => setShowModal(false)}
                        className="px-7 py-3 border border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 cursor-pointer transition"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        form="chefForm"
                        className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold shadow-sm cursor-pointer transition"
                    >
                        {chefData._id ? "Update Chef" : "Save Chef"}
                    </button>

                </div>

            </div>
        </div>
    );
};

export default ChefForm;