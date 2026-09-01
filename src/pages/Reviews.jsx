import { Star, MessageSquareQuote, Plus, X, Eye, Pencil, Trash2, Calendar, User, Phone, CheckCircle, Clock, Award, ThumbsUp, Sparkles, Crown } from "lucide-react";
import { useEffect, useState } from "react";
import AuthUser from "../Auth/AuthUser";
import { IMG_URL } from "../Helper/url_helper";
import ReviewForm from "../Forms/ReviewForm";

function renderStars(rating) {
    return Array.from({ length: 5 }, (_, i) => (
        <Star
            key={i}
            size={18}
            className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
        />
    ));
}

function Reviews() {
    const [showModal, setShowModal] = useState(false);
    const [reviews, setReviews] = useState([]);
    const { https } = AuthUser();
    const [isRefresh, setIsRefresh] = useState(0);

    const getReviews = async () => {
        await https.get('/reviews/list')
            .then((res) => {
                setReviews(res.data)
            }).catch((err) => {
                console.log(err);
            })
    }

    useEffect(() => {
        getReviews();
    }, [isRefresh])

    const [reviewData, setReviewData] = useState({
        customer_id: "",
        item_id: "",
        order_id: "",
        rating: "",
        food_rating: "",
        delivery_rating: "",
        title: "",
        review_text: "",
        image: "",
        is_verified: true,
        is_approved: true,
        helpful_count: "",
    })

    const DeleteReview = async (id) => {
        await https.delete(`/reviews/delete/${id}`)
        setIsRefresh((prev) => prev + 1);
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Premium Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 rounded-3xl p-8 mb-8 shadow-2xl shadow-orange-200/50">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-400/10 rounded-full blur-2xl"></div>

                <div className="relative flex justify-between items-center">
                    <div className="flex items-center gap-5">
                        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/20">
                            <MessageSquareQuote size={32} className="text-white" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <Crown size={18} className="text-yellow-300" />
                                <h2 className="text-3xl font-bold text-white">Reviews</h2>
                            </div>
                            <p className="text-orange-100 text-sm mt-1">Customer Feedback & Ratings</p>
                        </div>
                    </div>
                    <button
                        className="flex items-center cursor-pointer gap-2 bg-white/90 backdrop-blur-sm text-orange-600 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:bg-white hover:scale-105 transition-all duration-300"
                        onClick={() => setShowModal(true)}
                    >
                        <Plus size={18} /> Add Review
                    </button>
                </div>
            </div>

            <ReviewForm
                showModal={showModal}
                setShowModal={setShowModal}
                reviewData={reviewData}
                setReviewData={setReviewData}
                setIsRefresh={setIsRefresh}
            />

            {/* Premium Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="relative overflow-hidden bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400/10 to-amber-400/10 rounded-full blur-2xl group-hover:scale-150 transition duration-500"></div>
                    <div className="relative flex items-center gap-4">
                        <div className="bg-gradient-to-br from-orange-400 to-orange-500 p-3.5 rounded-2xl shadow-lg shadow-orange-200">
                            <Award size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Average Rating</p>
                            <div className="flex items-center gap-2">
                                <p className="text-3xl font-bold text-gray-800">4.8</p>
                                <Star size={22} className="fill-yellow-400 text-yellow-400" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative overflow-hidden bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-full blur-2xl group-hover:scale-150 transition duration-500"></div>
                    <div className="relative flex items-center gap-4">
                        <div className="bg-gradient-to-br from-blue-400 to-blue-500 p-3.5 rounded-2xl shadow-lg shadow-blue-200">
                            <MessageSquareQuote size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Reviews</p>
                            <p className="text-3xl font-bold text-gray-800">{reviews.length}</p>
                        </div>
                    </div>
                </div>

                <div className="relative overflow-hidden bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/10 to-emerald-400/10 rounded-full blur-2xl group-hover:scale-150 transition duration-500"></div>
                    <div className="relative flex items-center gap-4">
                        <div className="bg-gradient-to-br from-green-400 to-green-500 p-3.5 rounded-2xl shadow-lg shadow-green-200">
                            <CheckCircle size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">5-Star Reviews</p>
                            <p className="text-3xl font-bold text-gray-800">
                                {reviews.filter((r) => r.rating === 5).length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Premium Review Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {reviews.map((r, index) => (
                    <div key={r._id} className="group bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                        {/* Card Header with Gradient */}
                        <div className="bg-gradient-to-r from-gray-50 via-orange-50/50 to-white p-5 border-b border-gray-100">
                            <div className="flex justify-between items-start">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-orange-200">
                                        {r.customer_id?.charAt(0) || "U"}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-lg">{r.customer_id}</h4>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                                                Order: {r.order_id}
                                            </span>
                                            <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                                                Item: {r.item_id}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button
                                        onClick={() => { setReviewData(r); setShowModal(true) }}
                                        className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition-all duration-200 hover:scale-110"
                                    >
                                        <Pencil size={16} />
                                    </button>
                                    <button
                                        onClick={() => DeleteReview(r._id)}
                                        className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all duration-200 hover:scale-110"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-5">
                            {/* Rating Section */}
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        {renderStars(r.rating)}
                                    </div>
                                    <span className="text-sm font-bold text-gray-700">({r.rating})</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs bg-purple-100 px-3 py-1 rounded-full text-purple-600 font-medium">
                                        <ThumbsUp size={12} className="inline mr-1" />
                                        {r.helpful_count}
                                    </span>
                                </div>
                            </div>

                            {/* Food & Delivery Ratings */}
                            <div className="flex gap-3 mb-4">
                                <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-xl border border-amber-100">
                                    <span className="text-sm font-medium text-gray-700">🍽️ Food</span>
                                    <div className="flex items-center gap-1">
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <Star key={i} size={14} className={i < r.food_rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                                        ))}
                                        <span className="text-xs font-semibold text-gray-600 ml-1">{r.food_rating}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-xl border border-green-100">
                                    <span className="text-sm font-medium text-gray-700">🚚 Delivery</span>
                                    <div className="flex items-center gap-1">
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <Star key={i} size={14} className={i < r.delivery_rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                                        ))}
                                        <span className="text-xs font-semibold text-gray-600 ml-1">{r.delivery_rating}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Review Content */}
                            <div className="mb-4 bg-gray-50 rounded-xl p-4 border border-gray-100">
                                <h4 className="font-bold text-gray-800 mb-2">{r.title}</h4>
                                <p className="text-sm text-gray-600 leading-relaxed">{r.review_text}</p>
                            </div>

                            {/* Image */}
                            {r.image && (
                                <div className="mb-4 relative group/image">
                                    <img
                                        src={IMG_URL + "/" + r.image}
                                        alt={r.title}
                                        className="w-full h-48 object-cover rounded-xl border border-gray-200"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                                </div>
                            )}

                            {/* Status Badges */}
                            <div className="flex flex-wrap gap-2 mt-3 pt-4 border-t border-gray-100">
                                <span
                                    className={`px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${r.is_verified
                                        ? "bg-green-100 text-green-700 border border-green-200"
                                        : "bg-gray-100 text-gray-600 border border-gray-200"
                                        }`}
                                >
                                    {r.is_verified ? "✅ Verified" : "Unverified"}
                                </span>
                                <span
                                    className={`px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${r.is_approved
                                        ? "bg-blue-100 text-blue-700 border border-blue-200"
                                        : "bg-yellow-100 text-yellow-700 border border-yellow-200"
                                        }`}
                                >
                                    {r.is_approved ? "Approved" : "⏳ Pending"}
                                </span>
                                <span className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-purple-100 text-purple-700 border border-purple-200 flex items-center gap-1.5">
                                    <Sparkles size={12} />
                                    {r.helpful_count > 10 ? "Popular" : "Helpful"}
                                </span>
                            </div>

                            {/* Date */}
                            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                                <p className="text-xs text-gray-400 flex items-center gap-1.5">
                                    <Clock size={14} />
                                    {new Date(r.createdAt).toLocaleDateString("en-IN", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                </p>
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                                    Active
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {reviews.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl shadow-xl border border-gray-100">
                    <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-orange-200">
                        <MessageSquareQuote size={40} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">No Reviews Yet</h3>
                    <p className="text-gray-500">Be the first to share your experience!</p>
                    <button
                        className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg shadow-orange-200 hover:shadow-xl hover:scale-105 transition-all duration-300"
                        onClick={() => setShowModal(true)}
                    >
                        <Plus size={18} /> Add Your Review
                    </button>
                </div>
            )}
        </div>
    );
}

export default Reviews;