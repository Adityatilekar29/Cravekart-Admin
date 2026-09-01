import React from "react";
import { UploadCloud, X } from "lucide-react";
import AuthUser from "../Auth/AuthUser";

const ProductForm = ({ showModal, setShowModal, product, setproduct, isRefresh, setIsRefresh }) => {

    if (!showModal) return null;

    const { https } = AuthUser();
    console.log("product", product);

    const SaveProduct = async (e) => {
        e.preventDefault();

        try {

            if (product._id) {
                // Update

                await https.put("/menu/update", product).then((res) => {
                    console.log(res.data);
                    setIsRefresh((prev) => prev + 1);
                }).catch((err) => {
                    console.log("err", err);
                })

            } else {
                // Add
                await https.post("/menu/store", product);
                setIsRefresh((prev) => prev + 1);


            }
            console.log(product);

            setShowModal(false);
            setproduct({});
            setIsRefresh((prev) => prev + 1);


        } catch (err) {
            console.log(err);
        }
    };
    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

            <div className="bg-white w-full max-w-6xl rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden">

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-2xl font-bold">
                        Add Product
                    </h2>

                    <button
                        onClick={() => { setShowModal(false); setproduct({}); }}
                        className="text-gray-500 cursor-pointer hover:text-red-500"
                    >
                        <X />
                    </button>
                </div>

                {/* Body */}
                <div className="overflow-y-auto max-h-[80vh] bg-gray-50">

                    <form onSubmit={SaveProduct} className="p-6 space-y-6">

                        {/* Basic Information */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
                                Basic Information
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Product Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Product Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={product.foodName} onChange={(e) => setproduct({ ...product, foodName: e.target.value, })}
                                        placeholder="Margherita Pizza"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Category <span className="text-red-500">*</span>
                                    </label>
                                    <select value={product.category} onChange={(e) => setproduct({ ...product, category: e.target.value, })} className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition bg-white">
                                        <option value="">Select Category</option>
                                        <option>Pizza</option>
                                        <option>Burger</option>
                                        <option>Wraps</option>
                                        <option>Pasta</option>
                                        <option>Chicken</option>
                                        <option>Drinks</option>
                                        <option>Dessert</option>
                                    </select>
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Price (₹) <span className="text-red-500">*</span>
                                    </label>
                                    <input value={product.price} onChange={(e) => setproduct({ ...product, price: e.target.value, })}
                                        type="number"
                                        placeholder="299"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Compare Price */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Compare Price (₹)
                                    </label>
                                    <input value={product.compare_price} onChange={(e) => setproduct({ ...product, compare_price: e.target.value, })}
                                        type="number"
                                        placeholder="349"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Cost */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Cost (₹)
                                    </label>
                                    <input value={product.cost} onChange={(e) => setproduct({ ...product, cost: e.target.value, })}
                                        type="number"
                                        placeholder="180"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* SKU */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        SKU <span className="text-red-500">*</span>
                                    </label>
                                    <input value={product.sku} onChange={(e) => setproduct({ ...product, sku: e.target.value, })}
                                        type="text"
                                        placeholder="PIZ001"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Rating */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Rating
                                    </label>
                                    <input value={product.rating} onChange={(e) => setproduct({ ...product, rating: e.target.value, })}
                                        type="number"
                                        step="0.1"
                                        placeholder="4.8"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Stock */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Stock Status
                                    </label>
                                    <select
                                        value={product.stock}
                                        onChange={(e) =>
                                            setproduct({
                                                ...product,
                                                stock: e.target.value,
                                            })
                                        }
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4"
                                    >
                                        <option value="">Select Stock</option>
                                        <option value="Available">Available</option>
                                        <option value="Out Of Stock">Out Of Stock</option>
                                        <option value="Pre-order">Pre-order</option>
                                    </select>
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <select className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition bg-white"
                                        value={product.is_active ? "true" : "false"}
                                        onChange={(e) =>
                                            setproduct({
                                                ...product,
                                                is_active: e.target.value === "true",
                                            })
                                        }
                                    >
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </div>

                                {/* Slug */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Slug
                                    </label>
                                    <input value={product.slug} onChange={(e) => setproduct({ ...product, slug: e.target.value, })}
                                        type="text"
                                        placeholder="margherita-pizza"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Preparation Time */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Preparation Time (min)
                                    </label>
                                    <input value={product.preparation_time} onChange={(e) => setproduct({ ...product, preparation_time: e.target.value, })}
                                        type="number"
                                        placeholder="20"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Calories */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Calories
                                    </label>
                                    <input value={product.calories} onChange={(e) => setproduct({ ...product, calories: e.target.value, })}
                                        type="number"
                                        placeholder="850"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                                Description
                            </h3>

                            <div className="space-y-4">
                                {/* Short Description */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Short Description
                                    </label>
                                    <input value={product.short_description} onChange={(e) => setproduct({ ...product, short_description: e.target.value, })}
                                        type="text"
                                        placeholder="Cheesy classic pizza with fresh toppings"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Full Description */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Full Description
                                    </label>
                                    <textarea
                                        rows={4} value={product.description} onChange={(e) => setproduct({ ...product, description: e.target.value, })}
                                        placeholder="Write detailed product description..."
                                        className="w-full rounded-xl border border-gray-300 p-4 resize-none outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Images */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                                Product Images
                            </h3>

                            <div className="grid md:grid-cols-3 gap-5">
                                {/* Product Image */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Product Image <span className="text-red-500">*</span>
                                    </label>
                                    <label className="border-2 border-dashed border-gray-300 rounded-xl h-40 flex flex-col justify-center items-center cursor-pointer hover:bg-orange-50 hover:border-orange-400 transition">

                                        <UploadCloud className="w-10 h-10 text-orange-500" />
                                        <p className="mt-2 text-sm text-gray-600">Upload Product Image</p>
                                        <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 2MB</p>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                setproduct({
                                                    ...product,
                                                    image: e.target.files[0],
                                                })
                                            }
                                        />
                                    </label>
                                </div>

                                {/* Main Image */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Main Image
                                    </label>
                                    <label className="border-2 border-dashed border-gray-300 rounded-xl h-40 flex flex-col justify-center items-center cursor-pointer hover:bg-orange-50 hover:border-orange-400 transition">
                                        <UploadCloud className="w-10 h-10 text-orange-500" />
                                        <p className="mt-2 text-sm text-gray-600">Upload Main Image</p>
                                        <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 2MB</p>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                setproduct({
                                                    ...product,
                                                    main_image: e.target.files[0],
                                                })
                                            }
                                        />
                                    </label>
                                </div>

                                {/* Gallery Images */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Gallery Images
                                    </label>
                                    <label className="border-2 border-dashed border-gray-300 rounded-xl h-40 flex flex-col justify-center items-center cursor-pointer hover:bg-orange-50 hover:border-orange-400 transition">
                                        <UploadCloud className="w-10 h-10 text-orange-500" />
                                        <p className="mt-2 text-sm text-gray-600">Upload Gallery Images</p>
                                        <p className="text-xs text-gray-400 mt-1">Multiple images allowed</p>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                setproduct({
                                                    ...product,
                                                    gallery_images: [...e.target.files],
                                                })
                                            }
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Ingredients & Allergens */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                                Ingredients & Allergens
                            </h3>

                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Ingredients */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                                        Ingredients
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {[0, 1, 2, 3].map((index) => (
                                            <input
                                                key={index}
                                                type="text"
                                                value={product.ingredients?.[index] || ""}
                                                onChange={(e) => {
                                                    const updated = [...(product.ingredients || [])];
                                                    updated[index] = e.target.value;

                                                    setproduct({
                                                        ...product,
                                                        ingredients: updated,
                                                    });
                                                }}
                                                className="h-11 border border-gray-300 rounded-xl px-4"
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Allergens */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                                        Allergens
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {[0, 1, 2, 3].map((index) => (
                                            <input
                                                key={index}
                                                type="text"
                                                value={product.allergens?.[index] || ""}
                                                onChange={(e) => {
                                                    const updated = [...(product.allergens || [])];
                                                    updated[index] = e.target.value;

                                                    setproduct({
                                                        ...product,
                                                        allergens: updated,
                                                    });
                                                }}
                                                className="h-11 border border-gray-300 rounded-xl px-4"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SEO */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                                SEO Information
                            </h3>

                            <div className="grid md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Meta Title
                                    </label>
                                    <input
                                        type="text" value={product.meta_title} onChange={(e) => setproduct({ ...product, meta_title: e.target.value, })}
                                        placeholder="Best Margherita Pizza"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Meta Description
                                    </label>
                                    <input value={product.meta_description} onChange={(e) => setproduct({ ...product, meta_description: e.target.value, })}
                                        type="text"
                                        placeholder="SEO Description"
                                        className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Product Options */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-pink-500 rounded-full"></span>
                                Product Options
                            </h3>

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                <label className="flex items-center gap-2 cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input
                                        type="checkbox"
                                        checked={product.is_vegetarian}
                                        onChange={(e) =>
                                            setproduct({
                                                ...product,
                                                is_vegetarian: e.target.checked,
                                            })
                                        }
                                    />
                                    <span className="text-sm font-medium text-gray-700">🌿 Vegetarian</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input
                                        type="checkbox"
                                        checked={product.is_spicy}
                                        onChange={(e) =>
                                            setproduct({
                                                ...product,
                                                is_spicy: e.target.checked,
                                            })
                                        }
                                    />
                                    <span className="text-sm font-medium text-gray-700">🌶️ Spicy</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input type="checkbox" checked={product.is_seasonal} onChange={(e) => setproduct({ ...product, is_seasonal: e.target.checked, })} className="w-4 h-4 accent-orange-500" />
                                    <span className="text-sm font-medium text-gray-700">🌸 Seasonal</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input type="checkbox" checked={product.is_featured} onChange={(e) => setproduct({ ...product, is_featured: e.target.checked, })} className="w-4 h-4 accent-orange-500" />
                                    <span className="text-sm font-medium text-gray-700">⭐ Featured</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input type="checkbox" checked={product.is_active} onChange={(e) => setproduct({ ...product, is_active: e.target.checked, })} className="w-4 h-4 accent-orange-500" />
                                    <span className="text-sm font-medium text-gray-700">✅ Active</span>
                                </label>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="px-6 cursor-pointer py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition shadow-lg shadow-orange-200"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 cursor-pointer py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition shadow-lg shadow-orange-200"
                            >
                                {product._id ? "Update Product" : "Add Product"}
                            </button>
                        </div>
                    </form>

                </div>

            </div>

        </div>
    );
};

export default ProductForm;