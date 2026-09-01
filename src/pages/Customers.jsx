import { Users, Mail, Eye, X } from "lucide-react";
import AuthUser from "../Auth/AuthUser";
import { useEffect, useState } from "react";
function Customers() {


    const { http } = AuthUser();

    const [customers, setCustomers] = useState([])
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const getCustomers = async () => {
        await http.get("/customer/list").then((res) => {
            setCustomers(res.data)
        })
    }

    useEffect(() => {
        getCustomers();
    }, [])

    return (
        <div>
            <div className="flex items-center gap-3 mb-8">
                <div className="bg-orange-500 p-2.5 rounded-xl">
                    <Users size={22} className="text-white" />
                </div>
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-800">Customers</h2>
                    <p className="text-gray-400 text-sm">People who order from you</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">

                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase">
                                Customer
                            </th>

                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase">
                                Email
                            </th>
                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase">
                                Orders
                            </th>

                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase">
                                Status
                            </th>

                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {customers.map((c) => (
                            <tr
                                key={c._id}
                                className="border-b border-gray-50 hover:bg-orange-50/30 transition"
                            >

                                {/* Customer */}
                                <td className="p-4">
                                    <div className="flex items-center gap-3">

                                        <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 font-bold">
                                            {c.first_name?.charAt(0)}
                                        </div>

                                        <span className="font-semibold text-gray-800">
                                            {c.first_name} {c.last_name}
                                        </span>

                                    </div>
                                </td>

                                {/* Email */}
                                <td className="p-4 text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <Mail size={14} />
                                        {c.email}
                                    </div>
                                </td>

                                {/* Orders */}
                                <td className="p-4">
                                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold">
                                        {c.order_count} Orders
                                    </span>
                                </td>

                                {/* Status */}
                                <td className="p-4">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-semibold ${c.is_active
                                            ? "bg-green-100 text-green-600"
                                            : "bg-red-100 text-red-500"
                                            }`}
                                    >
                                        {c.is_active ? "Active" : "Inactive"}
                                    </span>
                                </td>

                                {/* View */}
                                <td className="p-4">
                                    <button
                                        onClick={() => setSelectedCustomer(c)}
                                        className="text-blue-500 hover:text-blue-700 cursor-pointer"
                                        title="View Customer"
                                    >
                                        <Eye size={19} />
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>


            {selectedCustomer && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden">

                        {/* Header */}
                        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
                            <div>
                                <h2 className="text-lg font-bold text-gray-800">Customer Details</h2>
                                <p className="text-xs text-gray-400">Complete customer information</p>
                            </div>
                            <button
                                onClick={() => setSelectedCustomer(null)}
                                className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-all"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Customer Header */}
                        <div className="px-5 py-3 bg-orange-50/50 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center text-base font-bold shadow-md flex-shrink-0">
                                {selectedCustomer.first_name?.charAt(0)}
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className="text-base font-bold text-gray-800 truncate">
                                    {selectedCustomer.first_name} {selectedCustomer.last_name}
                                </h3>
                                <p className="text-xs text-gray-500 truncate">{selectedCustomer.email}</p>
                            </div>
                        </div>

                        {/* Details Grid */}
                        <div className="p-4 grid grid-cols-2 gap-3 text-sm">

                            {/* Phone */}
                            <div className="bg-gray-50 p-2.5 rounded-lg">
                                <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1">
                                    📞 Phone
                                </p>
                                <p className="font-semibold text-gray-700 text-sm truncate">{selectedCustomer.phone}</p>
                            </div>

                            {/* Email */}
                            <div className="bg-gray-50 p-2.5 rounded-lg">
                                <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1">
                                    📧 Email
                                </p>
                                <p className="font-semibold text-gray-700 text-sm truncate">{selectedCustomer.email}</p>
                            </div>

                            {/* Address - Full Width */}
                            <div className="bg-gray-50 p-2.5 rounded-lg col-span-2">
                                <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1">
                                    📍 Address
                                </p>
                                <p className="font-semibold text-gray-700 text-sm">
                                    {selectedCustomer.address_line1}
                                    {selectedCustomer.address_line2 && `, ${selectedCustomer.address_line2}`}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {selectedCustomer.city}, {selectedCustomer.state} {selectedCustomer.postal_code}
                                </p>
                                <p className="text-xs text-gray-400">{selectedCustomer.country}</p>
                            </div>

                            {/* Coordinates */}
                            <div className="bg-gray-50 p-2.5 rounded-lg col-span-2">
                                <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1">
                                    🔍 Coordinates
                                </p>
                                <p className="font-semibold text-gray-700 text-sm">
                                    Lat: {selectedCustomer.latitude || "-"} | Long: {selectedCustomer.longitude || "-"}
                                </p>
                            </div>

                            {/* Status Badges - Full Width */}
                            <div className="col-span-2 grid grid-cols-3 gap-3">
                                {/* Loyalty Points */}
                                <div className="bg-yellow-50 p-2.5 rounded-lg text-center">
                                    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider">Loyalty</p>
                                    <span className="font-bold text-yellow-700 text-sm block mt-0.5">
                                        ⭐ {selectedCustomer.loyalty_points}
                                    </span>
                                </div>

                                {/* Total Orders */}
                                <div className="bg-blue-50 p-2.5 rounded-lg text-center">
                                    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider">Orders</p>
                                    <span className="font-bold text-blue-600 text-sm block mt-0.5">
                                        📦 {selectedCustomer.order_count}
                                    </span>
                                </div>

                                {/* Verification */}
                                <div className={`p-2.5 rounded-lg text-center ${selectedCustomer.is_verified ? 'bg-green-50' : 'bg-red-50'
                                    }`}>
                                    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider">Status</p>
                                    <span className={`font-semibold text-sm block mt-0.5 ${selectedCustomer.is_verified ? 'text-green-600' : 'text-red-500'
                                        }`}>
                                        {selectedCustomer.is_verified ? '✅ Verified' : '❌ Not Verified'}
                                    </span>
                                </div>
                            </div>

                            {/* Account Status & Dates */}
                            <div className="col-span-2 grid grid-cols-3 gap-3">
                                <div className="bg-gray-50 p-2.5 rounded-lg text-center">
                                    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider">Account</p>
                                    <span className={`font-semibold text-sm block mt-0.5 ${selectedCustomer.is_active ? 'text-green-600' : 'text-red-500'
                                        }`}>
                                        {selectedCustomer.is_active ? '🟢 Active' : '🔴 Inactive'}
                                    </span>
                                </div>

                                <div className="bg-gray-50 p-2.5 rounded-lg">
                                    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider">Created</p>
                                    <p className="font-semibold text-gray-700 text-xs truncate">
                                        {new Date(selectedCustomer.createdAt).toLocaleDateString('en-IN', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        })}
                                    </p>
                                </div>

                                <div className="bg-gray-50 p-2.5 rounded-lg">
                                    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-wider">Updated</p>
                                    <p className="font-semibold text-gray-700 text-xs truncate">
                                        {new Date(selectedCustomer.updatedAt).toLocaleDateString('en-IN', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        })}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}


        </div>
    );
}

export default Customers;