import {
    BarChart3,
    TrendingUp,
    IndianRupee,
    ShoppingBag,
    Download,
} from "lucide-react";


function Reports() {

    const topProducts = [
        { name: "Margherita Pizza", sold: 145, revenue: 36250 },
        { name: "Veg Burger", sold: 120, revenue: 14400 },
        { name: "Chicken Biryani", sold: 98, revenue: 21560 },
        { name: "Paneer Tikka", sold: 76, revenue: 15200 },
    ];
    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                    <div className="bg-orange-500 p-2.5 rounded-xl">
                        <BarChart3 size={22} className="text-white" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-800">Reports</h2>
                        <p className="text-gray-400 text-sm">Sales aani performance overview</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <select className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 bg-white">
                        <option>Weekly</option>
                        <option>Monthly</option>
                    </select>
                    <button className="flex cursor-pointer items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-orange-200 hover:opacity-90 transition">
                        <Download size={16} /> Export
                    </button>
                </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center mb-4 shadow-md">
                        <ShoppingBag size={20} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-400">Total Orders</p>
                    <h3 className="text-2xl font-extrabold text-gray-800 mt-1">160</h3>
                </div>
                <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-500 to-green-400 flex items-center justify-center mb-4 shadow-md">
                        <IndianRupee size={20} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-400">Total Revenue</p>
                    <h3 className="text-2xl font-extrabold text-gray-800 mt-1">₹48,700</h3>
                </div>
                <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-400 flex items-center justify-center mb-4 shadow-md">
                        <TrendingUp size={20} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-400">Avg Order Value</p>
                    <h3 className="text-2xl font-extrabold text-gray-800 mt-1">₹304</h3>
                </div>
            </div>



            {/* Top products table */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
                <div className="p-6 pb-0">
                    <h3 className="font-bold text-gray-800 mb-4">Top Selling Products</h3>
                </div>
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase">Product</th>
                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase">Units Sold</th>
                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase">Revenue</th>
                        </tr>
                    </thead>
                    <tbody>
                        {topProducts.map((p, i) => (
                            <tr key={i} className="border-b border-gray-50 hover:bg-orange-50/30 transition">
                                <td className="p-4 font-semibold text-gray-800">{p.name}</td>
                                <td className="p-4 text-gray-600">{p.sold}</td>
                                <td className="p-4 font-semibold text-gray-800">₹{p.revenue.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Reports;