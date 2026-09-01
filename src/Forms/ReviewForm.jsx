import { X } from 'lucide-react'
import React from 'react'
import AuthUser from '../Auth/AuthUser'

const ReviewForm = ({ showModal, setShowModal, reviewData, setReviewData, setIsRefresh }) => {
    if (!showModal) return null

    const { https } = AuthUser();

    const SaveReviews = async (e) => {
        e.preventDefault();

        try {

            if (reviewData._id) {
                await https.put("/reviews/update", reviewData).then((res) => {
                    console.log(res.data);
                })
                setIsRefresh((prev) => prev + 1)
            } else {
                await https.post("/reviews/store", reviewData).then((res) => {
                    console.log(res.data);
                    setIsRefresh((prev) => prev + 1)
                })

            }
            setIsRefresh((prev) => prev + 1)
            setShowModal(false)
            setReviewData({});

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
                        Add Review
                    </h2>

                    <button
                        onClick={() => { setShowModal(false); setReviewData({}); }}
                        className="text-gray-500 cursor-pointer hover:text-red-500"
                    >
                        <X />
                    </button>
                </div>
                <div className="overflow-y-auto max-h-[80vh] bg-gray-50">
                    <form onSubmit={SaveReviews} className="p-6 space-y-6 pb-8">
                        {/* Customer & Order Information */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
                                Review Information
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {/* Customer ID */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Customer ID <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={reviewData.customer_id} onChange={(e) => setReviewData({ ...reviewData, customer_id: e.target.value })}
                                        placeholder="CUST001"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Item ID */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Item ID <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={reviewData.item_id} onChange={(e) => setReviewData({ ...reviewData, item_id: e.target.value })}
                                        placeholder="ITEM101"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Order ID */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Order ID <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={reviewData.order_id} onChange={(e) => setReviewData({ ...reviewData, order_id: e.target.value })}
                                        placeholder="ORD1001"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Ratings */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                                Ratings
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {/* Overall Rating */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Overall Rating <span className="text-red-500">*</span>
                                    </label>
                                    <select value={reviewData.rating} onChange={(e) => setReviewData({ ...reviewData, rating: e.target.value })} className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none bg-white transition">
                                        <option value="">Select Rating</option>
                                        <option value="1">⭐ 1 Star</option>
                                        <option value="2">⭐⭐ 2 Stars</option>
                                        <option value="3">⭐⭐⭐ 3 Stars</option>
                                        <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                                        <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                                    </select>
                                </div>

                                {/* Food Rating */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Food Rating <span className="text-red-500">*</span>
                                    </label>
                                    <select value={reviewData.food_rating} onChange={(e) => setReviewData({ ...reviewData, food_rating: e.target.value })} className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none bg-white transition">
                                        <option value="">Select Rating</option>
                                        <option value="1">⭐ 1 Star</option>
                                        <option value="2">⭐⭐ 2 Stars</option>
                                        <option value="3">⭐⭐⭐ 3 Stars</option>
                                        <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                                        <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                                    </select>
                                </div>

                                {/* Delivery Rating */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Delivery Rating <span className="text-red-500">*</span>
                                    </label>
                                    <select value={reviewData.delivery_rating} onChange={(e) => setReviewData({ ...reviewData, delivery_rating: e.target.value })} className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none bg-white transition">
                                        <option value="">Select Rating</option>
                                        <option value="1">⭐ 1 Star</option>
                                        <option value="2">⭐⭐ 2 Stars</option>
                                        <option value="3">⭐⭐⭐ 3 Stars</option>
                                        <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                                        <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Review Content */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                                Review Content
                            </h3>

                            <div className="space-y-4">
                                {/* Title */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Title <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={reviewData.title} onChange={(e) => setReviewData({ ...reviewData, title: e.target.value })}
                                        placeholder="Excellent Food"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Review Text */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Review Text <span className="text-red-500">*</span>
                                    </label>
                                    <textarea value={reviewData.review_text} onChange={(e) => setReviewData({ ...reviewData, review_text: e.target.value })}
                                        rows={4}
                                        placeholder="Write your review here..."
                                        className="w-full rounded-xl border border-gray-300 p-4 resize-none focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Images */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                                Review Images
                            </h3>

                            <div className="gap-5">
                                {/* Image 1 */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Image 1
                                    </label>
                                    <label className="border-2 border-dashed border-gray-300 rounded-xl h-32 flex flex-col justify-center items-center cursor-pointer hover:bg-orange-50 hover:border-orange-400 transition">
                                        <svg className="w-10 h-10 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <p className="text-sm text-gray-600 mt-2">Upload Image 1</p>
                                        <span className="text-xs text-gray-400">PNG, JPG up to 2MB</span>
                                        <input type="file" onChange={(e) => setReviewData({ ...reviewData, image: e.target.files[0] })} className="hidden" accept="image/*" />
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Status Options */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-pink-500 rounded-full"></span>
                                Review Status
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <label className="flex items-center gap-3 cursor-pointer p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input type="checkbox" checked={reviewData.is_verified} onChange={(e) => setReviewData({ ...reviewData, is_verified: e.target.checked })} className="w-4 h-4 accent-orange-500" />
                                    <div>
                                        <span className="text-sm font-medium text-gray-700">✅ Verified Purchase</span>
                                        <p className="text-xs text-gray-400">Customer purchased this item</p>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <input type="checkbox" checked={reviewData.is_approved} onChange={(e) => setReviewData({ ...reviewData, is_approved: e.target.checked })} className="w-4 h-4 accent-orange-500" />
                                    <div>
                                        <span className="text-sm font-medium text-gray-700">📝 Approved</span>
                                        <p className="text-xs text-gray-400">Review is approved and visible</p>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 sticky bottom-0 bg-white -mx-6 px-6 py-4 shadow-lg rounded-b-2xl">
                            <button
                                type="button" onClick={() => setShowModal(false)}
                                className="px-6 cursor-pointer py-2.5 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 cursor-pointer py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition shadow-lg shadow-orange-200"
                            >
                                {reviewData._id ? "Update Review" : "Save Review"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ReviewForm