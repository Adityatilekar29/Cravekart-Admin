import React from 'react';
import { IMG_URL } from '../Helper/url_helper';

const ProductsDetailsModal = ({ selectedProduct, setSelectedProduct }) => {
    if (!selectedProduct) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl animate-scaleIn">

                {/* Header */}
                <div className="sticky top-0 bg-white z-10 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-full overflow-hidden">
                            <img
                                src={IMG_URL + "/" + selectedProduct.image}
                                alt={selectedProduct.foodName}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-gray-800">Product Details</h2>
                            <p className="text-[10px] text-gray-400">#{selectedProduct.sku}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setSelectedProduct(null)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full text-gray-400 hover:text-red-500 transition-all duration-200 text-lg"
                    >
                        ✕
                    </button>
                </div>

                {/* Content */}
                <div className="p-4 overflow-y-auto max-h-[calc(90vh-64px)]">

                    {/* Product Image & Quick Info */}
                    <div className="flex flex-col md:flex-row gap-4 mb-5 pb-4 border-b border-gray-100">
                        <div className="flex mx-auto md:mx-0">
                            <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-md bg-gray-50 flex items-center justify-center">
                                <img
                                    src={IMG_URL + "/" + selectedProduct.main_image}
                                    alt={selectedProduct.foodName}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                        </div>

                        <div className="flex-1 space-y-2">
                            <h3 className="text-xl font-bold text-gray-800">{selectedProduct.foodName}</h3>
                            <div className="flex flex-wrap gap-1.5">
                                <span className="px-2.5 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                                    {selectedProduct.category}
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${selectedProduct.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                    }`}>
                                    {selectedProduct.is_active ? 'Active' : 'Inactive'}
                                </span>
                                <span className="px-2.5 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                                    ⭐ {selectedProduct.rating}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-3 text-xs">
                                <span className={`flex items-center gap-1 ${selectedProduct.is_vegetarian ? 'text-green-600' : 'text-red-600'}`}>
                                    {selectedProduct.is_vegetarian ? '🌿 Vegetarian' : '🥩 Non-Veg'}
                                </span>
                                <span className={`flex items-center gap-1 ${selectedProduct.is_spicy ? 'text-red-500' : 'text-gray-500'}`}>
                                    {selectedProduct.is_spicy ? '🌶️ Spicy' : '😌 Mild'}
                                </span>
                                <span className="flex items-center gap-1 text-blue-600">
                                    ⏱️ {selectedProduct.preparation_time} min
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Pricing Cards */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-3 text-center border border-green-200">
                            <p className="text-[10px] text-green-600 font-medium uppercase tracking-wider">Price</p>
                            <p className="text-lg font-bold text-green-700">₹{selectedProduct.price}</p>
                        </div>
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 text-center border border-blue-200">
                            <p className="text-[10px] text-blue-600 font-medium uppercase tracking-wider">Compare</p>
                            <p className="text-lg font-bold text-blue-700">₹{selectedProduct.compare_price}</p>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 text-center border border-purple-200">
                            <p className="text-[10px] text-purple-600 font-medium uppercase tracking-wider">Cost</p>
                            <p className="text-lg font-bold text-purple-700">₹{selectedProduct.cost}</p>
                        </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-5">
                        <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider mb-0.5">Calories</p>
                            <p className="text-sm font-semibold text-gray-700">{selectedProduct.calories} kcal</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider mb-0.5">Prep Time</p>
                            <p className="text-sm font-semibold text-gray-700">{selectedProduct.preparation_time} min</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider mb-0.5">Slug</p>
                            <p className="text-xs font-medium text-gray-700 truncate">{selectedProduct.slug}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider mb-0.5">Features</p>
                            <div className="flex flex-wrap gap-1">
                                {selectedProduct.is_featured && <span className="px-1.5 py-0.5 bg-yellow-100 text-yellow-700 rounded text-[10px]">⭐ Featured</span>}
                                {selectedProduct.is_seasonal && <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-[10px]">🌸 Seasonal</span>}
                            </div>
                        </div>
                    </div>

                    {/* Description Section */}
                    <div className="space-y-4 mb-5">
                        <div>
                            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-2">
                                <span className="w-0.5 h-5 bg-orange-500 rounded-full"></span>
                                Description
                            </h4>
                            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedProduct.description}</p>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-2">
                                <span className="w-0.5 h-5 bg-blue-500 rounded-full"></span>
                                Short Description
                            </h4>
                            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedProduct.short_description}</p>
                        </div>
                    </div>

                    {/* Ingredients & Allergens Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Ingredients */}
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                            <h4 className="text-xs font-bold text-green-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                                🥬 Ingredients
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                                {Object.values(selectedProduct.ingredients ?? {}).map((item, index) => (
                                    <span key={index} className="px-2.5 py-1 bg-white/80 rounded-lg text-xs text-gray-700 shadow-sm border border-green-100">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Allergens */}
                        <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-lg p-4 border border-red-200">
                            <h4 className="text-xs font-bold text-red-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                                ⚠️ Allergens
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                                {(Array.isArray(selectedProduct.allergens)
                                    ? selectedProduct.allergens
                                    : selectedProduct.allergens?.contains || []
                                ).map((item, index) => (
                                    <span key={index} className="px-2.5 py-1 bg-white/80 rounded-lg text-xs text-red-600 shadow-sm border border-red-100">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-5 pt-3 border-t border-gray-100 text-center">
                        <p className="text-[10px] text-gray-400">🔄 Last updated: {new Date().toLocaleDateString()}</p>
                    </div>
                </div>
            </div>

            {/* Add custom animation */}
            <style jsx>{`
                @keyframes scaleIn {
                    from {
                        opacity: 0;
                        transform: scale(0.95) translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
                .animate-scaleIn {
                    animation: scaleIn 0.2s ease-out;
                }
            `}</style>
        </div>
    );
};

export default ProductsDetailsModal;