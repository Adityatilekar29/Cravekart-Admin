import { useEffect, useState } from "react";
import {
  ShoppingBag,
  Clock,
  ChefHat,
  CheckCircle,
  Eye,
} from "lucide-react";
import AuthUser from "../Auth/AuthUser";
import OrderDetailsModal from "../components/OrderDetailsModal";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const { http } = AuthUser();

  const statusConfig = {
    pending: {
      color: "bg-yellow-100 text-yellow-700",
      icon: Clock,
    },

    preparing: {
      color: "bg-blue-100 text-blue-700",
      icon: ChefHat,
    },

    delivered: {
      color: "bg-green-100 text-green-700",
      icon: CheckCircle,
    },
  };

  // =========================
  // GET ORDERS
  // =========================
  const getOrders = async () => {
    try {
      const res = await http.get("/order/list");

      setOrders(res.data);
    } catch (err) {
      console.log("Get Orders Error:", err);
    }
  };

  // =========================
  // UPDATE STATUS
  // =========================
  const updateStatus = async (id, newStatus) => {
    try {
      setUpdatingId(id);

      // Backend la status pathav
      const res = await http.put(`/order/status/${id}`, {
        status: newStatus,
      });

      console.log("Status Updated:", res.data);

      // Frontend state pan update kar
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === id
            ? {
              ...order,
              status: newStatus,
            }
            : order
        )
      );

    } catch (err) {
      console.log("Update Status Error:", err);

      // API fail zali tar database madhla actual data parat ghe
      getOrders();

      alert("Status update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  // =========================
  // GET ORDERS ON PAGE LOAD
  // =========================
  useEffect(() => {
    getOrders();
  }, []);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-orange-500 p-2.5 rounded-xl">
          <ShoppingBag size={22} className="text-white" />
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-gray-800">
            Orders
          </h2>

          <p className="text-gray-400 text-sm">
            Manage all customer orders
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-4 text-center">Order No</th>
              <th className="p-4 text-center">Customer</th>
              <th className="p-4 text-center">Type</th>
              <th className="p-4 text-center">Date</th>
              <th className="p-4 text-center">Amount</th>
              <th className="p-4 text-center">Payment</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => {
                const status =
                  statusConfig[order.status?.toLowerCase()] ||
                  statusConfig.pending;

                const StatusIcon = status.icon;

                return (
                  <tr
                    key={order._id}
                    className="border-b border-gray-100 hover:bg-orange-50 transition"
                  >
                    {/* Order Number */}
                    <td className="p-4 text-center font-semibold">
                      {order.order_number}
                    </td>

                    {/* Customer */}
                    <td className="p-4 text-center">
                      {order.customer_id
                        ? `${order.customer_id.first_name} ${order.customer_id.last_name}`
                        : "Customer Not Found"
                      }
                    </td>
                    {/* Type */}
                    <td className="p-4 text-center capitalize">
                      {order.order_type}
                    </td>

                    {/* Date */}
                    <td className="p-4 text-center">
                      {new Date(
                        order.order_date
                      ).toLocaleDateString()}
                    </td>

                    {/* Amount */}
                    <td className="p-4 text-center font-semibold text-green-600">
                      ₹{order.total_amount}
                    </td>

                    {/* Payment */}
                    <td className="p-4 text-center">
                      <div className="flex flex-col">
                        <span className="capitalize">
                          {order.payment_method}
                        </span>

                        <span
                          className={`text-xs ${order.payment_status === "paid"
                            ? "text-green-600"
                            : "text-red-500"
                            }`}
                        >
                          {order.payment_status}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="p-4 text-center">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}
                      >
                        <StatusIcon size={14} />

                        {order.status}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="p-4 text-center">
                      <div className="flex gap-2 justify-center items-center">

                        {/* View */}
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="text-blue-500 hover:text-blue-600 transition cursor-pointer"
                          title="View"
                        >
                          <Eye size={18} />
                        </button>

                        {/* Status Select */}
                        <select
                          value={order.status?.toLowerCase()}
                          disabled={updatingId === order._id}
                          onChange={(e) =>
                            updateStatus(
                              order._id,
                              e.target.value
                            )
                          }
                          className="border border-gray-400 cursor-pointer rounded-lg px-2 py-1 disabled:opacity-50"
                        >
                          <option value="pending">
                            Pending
                          </option>

                          <option value="preparing">
                            Preparing
                          </option>

                          <option value="delivered">
                            Delivered
                          </option>
                        </select>

                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="8"
                  className="text-center p-8 text-gray-500"
                >
                  No Orders Found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <OrderDetailsModal
          selectedOrder={selectedOrder}
          setSelectedOrder={setSelectedOrder}
        />
      </div>
    </div>
  );
}

export default OrdersPage;