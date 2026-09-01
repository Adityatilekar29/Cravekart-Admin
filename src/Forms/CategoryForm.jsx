import React from 'react'
import AuthUser from '../Auth/AuthUser';
import { UploadCloud } from 'lucide-react';

const CategoryForm = ({ showModal, setShowModal, categoryData, setCategoryData, setIsRefresh }) => {
    if (!showModal) return null;

    const { https } = AuthUser();

    const CategorySave = async (e) => {
        e.preventDefault();
        try {

            if (categoryData._id) {
                await https.put("/category/update", categoryData).then((res) => {
                    console.log(res.data);
                })
                setIsRefresh((prev) => prev + 1)
            } else {
                // Add
                await https.post("/category/store", categoryData).then((res) => {
                    console.log(res.data);
                })
                setIsRefresh((prev) => prev + 1)
            }

            setShowModal(false)
            setCategoryData({});
            setIsRefresh((prev) => prev + 1)


        } catch (error) {
            console.log("error", error);

        }

    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

            <div className="bg-white w-full max-w-6xl rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden">

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-2xl font-bold">
                        Add Category
                    </h2>

                    <button
                        type="button"
                        onClick={() => setShowModal(false)}
                        className="text-gray-500 cursor-pointer hover:text-red-500 text-2xl"
                    >
                        ✕
                    </button>
                </div>

                <div className="overflow-y-auto max-h-[80vh] bg-gray-50">
                    <form onSubmit={CategorySave} className="p-6 space-y-6 pb-8">
                        {/* Basic Information */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
                                Category Information
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Category Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Category Name <span className="text-red-500">*</span>
                                    </label>
                                    <input value={categoryData.name} onChange={(e) => setCategoryData({ ...categoryData, name: e.target.value })}
                                        type="text"
                                        placeholder="Fast Food"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Slug */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Slug <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={categoryData.slug} onChange={(e) => setCategoryData({ ...categoryData, slug: e.target.value })}
                                        placeholder="fast-food"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Icon */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Icon (Emoji)
                                    </label>
                                    <input
                                        type="text" value={categoryData.icon} onChange={(e) => setCategoryData({ ...categoryData, icon: e.target.value })}
                                        placeholder="🍕"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                        maxLength="2"
                                    />
                                </div>

                                {/* Parent Category */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Parent Id
                                    </label>
                                    <input type="number" value={categoryData.parent_id} onChange={(e) => setCategoryData({ ...categoryData, parent_id: e.target.value })}
                                        placeholder="1"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition">

                                    </input>
                                </div>

                                {/* Sort Order */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Sort Order
                                    </label>
                                    <input
                                        type="number" value={categoryData.sort_order} onChange={(e) => setCategoryData({ ...categoryData, sort_order: e.target.value })}
                                        placeholder="1"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Status <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={categoryData.is_active ? "active" : "inactive"}
                                        onChange={(e) =>
                                            setCategoryData({
                                                ...categoryData,
                                                is_active: e.target.value === "active"
                                            })
                                        } className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none bg-white transition"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                                Description
                            </h3>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Description
                                </label>
                                <textarea
                                    rows={3} value={categoryData.description} onChange={(e) => setCategoryData({ ...categoryData, description: e.target.value })}
                                    placeholder="Write category description..."
                                    className="w-full rounded-xl border border-gray-300 p-4 resize-none focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                />
                            </div>
                        </div>

                        {/* Image Upload */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                                Category Image
                            </h3>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                    Upload Image
                                </label>

                                <label className="border-2 border-dashed border-gray-300 rounded-xl h-40 flex flex-col justify-center items-center cursor-pointer hover:bg-orange-50 hover:border-orange-400 transition">

                                    <UploadCloud className="w-10 h-10 text-orange-500" />
                                    <p className="font-semibold mt-3 text-gray-700">Upload Category Image</p>
                                    <span className="text-sm text-gray-500">PNG, JPG (Max 2MB)</span>
                                    <input type="file" onChange={(e) => setCategoryData({ ...categoryData, image_url: e.target.files[0] })} className="hidden" accept="image/*" />
                                </label>
                            </div>
                        </div>

                        {/* Category Options */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-pink-500 rounded-full"></span>
                                Category Options
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <label className="flex items-center gap-3 cursor-pointer p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input checked={categoryData.is_featured} onChange={(e) => setCategoryData({ ...categoryData, is_featured: e.target.checked })} type="checkbox" className="w-4 h-4 accent-orange-500" />
                                    <div>
                                        <span className="text-sm font-medium text-gray-700">⭐ Featured Category</span>
                                        <p className="text-xs text-gray-400">Show this category as featured</p>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input type="checkbox" checked={categoryData.is_active} onChange={(e) => setCategoryData({ ...categoryData, is_active: e.target.checked })} className="w-4 h-4 accent-orange-500" />
                                    <div>
                                        <span className="text-sm font-medium text-gray-700">✅ Active Category</span>
                                        <p className="text-xs text-gray-400">Category will be visible to users</p>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 sticky bottom-0 bg-white -mx-6 px-6 py-4 shadow-lg rounded-b-2xl">
                            <button
                                type="button" onClick={() => { setShowModal(false); setCategoryData({}) }}
                                className="px-6 py-2.5 cursor-pointer border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 cursor-pointer bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition shadow-lg shadow-orange-200"
                            >
                                {categoryData._id ? "Update Category" : "Save Category"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

    )
}

export default CategoryForm