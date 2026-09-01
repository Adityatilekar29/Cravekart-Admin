import { X } from 'lucide-react'
import React from 'react'
import AuthUser from '../Auth/AuthUser'

const ReservationForm = ({ showModal, setShowModal, reservationData, setReservationData, setIsRefresh }) => {
    if (!showModal) return null

    const { https, http } = AuthUser();

    const SaveReservation = async (e) => {
        e.preventDefault();

        try {

            if (reservationData._id) {
                await http.put("/reservation/update", reservationData)
                setIsRefresh((prev) => prev + 1);

            } else {
                await http.post("/reservation/store", reservationData).then((res) => {
                    console.log(res.data);
                    setIsRefresh((prev) => prev + 1);
                })
            }
            setShowModal(false)
            setReservationData({});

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
                        Add Reservation
                    </h2>

                    <button
                        onClick={() => { setShowModal(false); setReservationData({}); }}
                        className="text-gray-500 cursor-pointer hover:text-red-500"
                    >
                        <X />
                    </button>
                </div>
                <div className="overflow-y-auto max-h-[80vh] bg-gray-50">

                    <form onSubmit={SaveReservation} className="p-6 space-y-6">
                        {/* Basic Information */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
                                Reservation Information
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Customer ID */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Customer ID <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={reservationData.customer_id} onChange={(e) => setReservationData({ ...reservationData, customer_id: e.target.value })}
                                        placeholder="CUST001"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Reservation Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Reservation Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={reservationData.reservationName} onChange={(e) => setReservationData({ ...reservationData, reservationName: e.target.value })}
                                        placeholder="Aditya Tilekar"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Contact Phone */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Contact Phone <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel" value={reservationData.contact_phone} onChange={(e) => setReservationData({ ...reservationData, contact_phone: e.target.value })}
                                        placeholder="9876543210"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Number of Guests */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Number of Guests <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number" value={reservationData.number_of_guests} onChange={(e) => setReservationData({ ...reservationData, number_of_guests: e.target.value })}

                                        placeholder="4"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Date & Time */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                                Date & Time
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {/* Date */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Reservation Date <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date" value={reservationData.date} onChange={(e) => setReservationData({ ...reservationData, date: e.target.value })}
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Start Time */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Start Time <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="time" value={reservationData.reservation_time} onChange={(e) => setReservationData({ ...reservationData, reservation_time: e.target.value })}
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* End Time */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        End Time
                                    </label>
                                    <input
                                        type="time" value={reservationData.end_time} onChange={(e) => setReservationData({ ...reservationData, end_time: e.target.value })}
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Table & Section */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                                Table & Section
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Table Number */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Table Number <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" value={reservationData.table_number} onChange={(e) => setReservationData({ ...reservationData, table_number: e.target.value })}
                                        placeholder="T12"
                                        className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                    />
                                </div>

                                {/* Section */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Section <span className="text-red-500">*</span>
                                    </label>
                                    <select value={reservationData.section} onChange={(e) => setReservationData({ ...reservationData, section: e.target.value })} className="w-full h-11 rounded-xl border border-gray-300 px-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none bg-white transition">
                                        <option value="">Select Section</option>
                                        <option value="Family Hall">Family Hall</option>
                                        <option value="Main Hall">Main Hall</option>
                                        <option value="Private Room">Private Room</option>
                                        <option value="Garden Area">Garden Area</option>
                                        <option value="Terrace">Terrace</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Status & Options */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-pink-500 rounded-full"></span>
                                Status & Options
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Status */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Status <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={reservationData.status}
                                        onChange={(e) =>
                                            setReservationData({
                                                ...reservationData,
                                                status: e.target.value
                                            })
                                        }
                                    >
                                        <option value="confirmed">Confirmed</option>
                                        <option value="pending">Pending</option>
                                        <option value="cancelled">Cancelled</option>
                                        <option value="completed">Completed</option>
                                        <option value="no-show">No Show</option>
                                    </select>
                                </div>

                                {/* Recurring */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Recurring Reservation
                                    </label>
                                    <div className="flex items-center gap-4 h-11">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="recurring"
                                                value="yes"
                                                checked={reservationData.is_recurring === true}
                                                onChange={() =>
                                                    setReservationData({
                                                        ...reservationData,
                                                        is_recurring: true
                                                    })
                                                }
                                                className="w-4 h-4 accent-orange-500"
                                            />
                                            <span className="text-sm text-gray-700">Yes</span>
                                        </label>

                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="recurring"
                                                value="no"
                                                checked={reservationData.is_recurring === false}
                                                onChange={() =>
                                                    setReservationData({
                                                        ...reservationData,
                                                        is_recurring: false
                                                    })
                                                }
                                                className="w-4 h-4 accent-orange-500"
                                            />
                                            <span className="text-sm text-gray-700">No</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Special Requests */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                                Special Requests
                            </h3>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Special Requests
                                </label>
                                <textarea value={reservationData.special_requests} onChange={(e) => setReservationData({ ...reservationData, special_requests: e.target.value })}
                                    rows={3}
                                    placeholder="Window seat and birthday decoration"
                                    className="w-full rounded-xl border border-gray-300 p-4 resize-none focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition"
                                />
                            </div>
                        </div>

                        {/* System Information */}
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                System Information
                            </h4>
                            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                                <p><span className="font-medium">ID:</span> 6a61e27f0108ae243091e9b6</p>
                                <p><span className="font-medium">Created:</span> 2026-07-23</p>
                                <p><span className="font-medium">Updated:</span> 2026-07-23</p>
                                <p><span className="font-medium">Version:</span> 0</p>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 sticky bottom-0 bg-white -mx-6 px-6 py-4 shadow-lg rounded-b-2xl">
                            <button
                                type="button" onClick={() => setShowModal(false)}
                                className="px-6 py-2.5 border border-gray-300 cursor-pointer rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 bg-gradient-to-r from-orange-500 cursor-pointer to-orange-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition shadow-lg shadow-orange-200"
                            >
                                {reservationData._id ? "Update Reservation" : "Save Reservation"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ReservationForm