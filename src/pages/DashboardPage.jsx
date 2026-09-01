import {
  ShoppingBag,
  Package,
  Users,
  IndianRupee,
  TrendingUp,
} from "lucide-react";
import { BarChart3 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from "recharts";
function Dashboard() {

  const stats = [
    { label: "Total Orders", value: 3, icon: ShoppingBag, color: "from-orange-500 to-orange-400", route: "/orders" },
    { label: "Total Products", value: 3, icon: Package, color: "from-green-500 to-green-400", route: "/products" },
    { label: "Total Customers", value: 3, icon: Users, color: "from-blue-500 to-blue-400", route: "/customers" },
    { label: "Revenue", value: "₹48,700", icon: IndianRupee, color: "from-purple-500 to-purple-400", route: "/reports" },
  ];



  const weeklyData = [
    { name: "Mon", orders: 12, revenue: 4200 },
    { name: "Tue", orders: 18, revenue: 5400 },
    { name: "Wed", orders: 15, revenue: 4800 },
    { name: "Thu", orders: 22, revenue: 6600 },
    { name: "Fri", orders: 28, revenue: 8200 },
    { name: "Sat", orders: 35, revenue: 10500 },
    { name: "Sun", orders: 30, revenue: 9000 },
  ];

  const topProducts = [
    { name: "Margherita Pizza", sold: 145, revenue: 36250 },
    { name: "Veg Burger", sold: 120, revenue: 14400 },
    { name: "Chicken Biryani", sold: 98, revenue: 21560 },
    { name: "Paneer Tikka", sold: 76, revenue: 15200 },
  ];

  const nevigate = useNavigate()

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-800">Dashboard</h2>
          <p className="text-gray-400 text-sm mt-1">Welcome back, here's your overview</p>
        </div>
        <Link to="/reports" className="flex items-center gap-2 bg-green-50 text-green-600 px-4 py-2 rounded-xl text-sm font-medium">
          <TrendingUp size={16} /> +12% this week
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item, i) => (
          <div key={i} className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
            <div onClick={() => nevigate(item.route)} style={{ cursor: "pointer" }} className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-md`}>
              <item.icon size={20} className="text-white" />
            </div>
            <p className="text-sm text-gray-400">{item.label}</p>
            <h3 className="text-2xl font-extrabold text-gray-800 mt-1">{item.value}</h3>
          </div>
        ))}
      </div>


      <div className="grid grid-cols-1 mt-4 lg:grid-cols-2 gap-5 mb-8">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Orders Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="orders" fill="#f97316" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#22c55e"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>


      {/* <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
        <h3 className="text-xl font-bold mb-5">Top Selling Products</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Product</th>
                <th className="text-center py-3">Sold</th>
                <th className="text-right py-3">Revenue</th>
              </tr>
            </thead>

            <tbody>
              {topProducts.map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="py-3">{item.name}</td>
                  <td className="text-center">{item.sold}</td>
                  <td className="text-right font-semibold text-green-600">
                    ₹{item.revenue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div> */}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Quick Summary</h3>
        <p className="text-gray-400 text-sm">
          Recent activity, charts, aani analytics ithe pudhe add karta yeil.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;