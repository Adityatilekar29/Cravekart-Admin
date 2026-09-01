import React from 'react'

const ReservationDetailsModal = ({
    showModaldata,
    setShowModaldata,
    selectedReservation
}) => {
    if (!showModaldata || !selectedReservation) return null;

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-700'
            case 'pending': return 'bg-yellow-100 text-yellow-700'
            case 'cancelled': return 'bg-red-100 text-red-700'
            case 'completed': return 'bg-blue-100 text-blue-700'
            default: return 'bg-gray-100 text-gray-700'
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-gray-100 overflow-hidden">

                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-orange-50 to-white">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center text-white text-sm">
                            📋
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-gray-800">Reservation Details</h3>
                            <p className="text-[10px] text-gray-400">#{selectedReservation._id?.slice(-6)}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowModaldata(false)}
                        className="w-8 h-8 rounded-full hover:bg-red-50 hover:text-red-500 text-gray-400 flex items-center justify-center transition text-lg"
                    >
                        ✕
                    </button>
                </div>

                {/* Content */}
                <div className="p-5 space-y-4">
                    {/* Customer Info */}
                    <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>
                                <p className="text-[10px] text-gray-400">Customer ID</p>
                                <p className="font-medium text-gray-800">{selectedReservation.customer_id}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">Name</p>
                                <p className="font-medium text-gray-800 truncate">{selectedReservation.reservationName}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">Phone</p>
                                <p className="font-medium text-gray-800 text-sm">{selectedReservation.contact_phone}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">Guests</p>
                                <p className="font-medium text-gray-800">{selectedReservation.number_of_guests}</p>
                            </div>
                        </div>
                    </div>

                    {/* Date Time Table */}
                    <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                        <div className="grid grid-cols-3 gap-2 text-sm">
                            <div>
                                <p className="text-[10px] text-gray-400">Date</p>
                                <p className="font-medium text-gray-800 text-xs">
                                    {new Date(selectedReservation.reservation_date).toLocaleDateString('en-IN', {
                                        day: '2-digit',
                                        month: 'short'
                                    })}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">Start</p>
                                <p className="font-medium text-gray-800 text-xs">{selectedReservation.reservation_time}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">End</p>
                                <p className="font-medium text-gray-800 text-xs">{selectedReservation.end_time}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">Table</p>
                                <p className="font-medium text-gray-800">{selectedReservation.table_number}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">Section</p>
                                <p className="font-medium text-gray-800 text-xs truncate">{selectedReservation.section}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">Recurring</p>
                                <p className="font-medium text-gray-800">{selectedReservation.is_recurring ? '✅' : '❌'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center justify-between bg-gray-50 rounded-xl px-3.5 py-2.5 border border-gray-100">
                        <p className="text-[10px] text-gray-400 font-medium">Status</p>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedReservation.status)}`}>
                            {selectedReservation.status.charAt(0).toUpperCase() + selectedReservation.status.slice(1)}
                        </span>
                    </div>

                    {/* Special Requests */}
                    {selectedReservation.special_requests && (
                        <div className="bg-amber-50 rounded-xl p-3.5 border border-amber-100">
                            <p className="text-[10px] text-amber-600 font-medium mb-1">💬 Special Request</p>
                            <p className="text-sm text-gray-700">{selectedReservation.special_requests}</p>
                        </div>
                    )}

                    {/* Created At */}
                    <div className="text-center">
                        <p className="text-[10px] text-gray-400">
                            Created: {new Date(selectedReservation.createdAt).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-2 px-5 py-3.5 border-t border-gray-100 bg-gray-50/50">
                    <button
                        onClick={() => setShowModaldata(false)}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition font-medium"
                    >
                        Close
                    </button>
                    <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-lg text-sm font-medium hover:opacity-90 transition shadow-sm shadow-orange-200">
                        Edit
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ReservationDetailsModal