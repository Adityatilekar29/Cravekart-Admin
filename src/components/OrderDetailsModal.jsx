// src/components/OrderDetailsModal.jsx

import { useEffect, useState } from "react";
import AuthUser from "../Auth/AuthUser";

function OrderDetailsModal({ selectedOrder, setSelectedOrder }) {
  if (!selectedOrder) return null;

  const [orderItems, setOrderItems] = useState([]);
  const { http } = AuthUser();

  const getOrderItem = async () => {
    const res = await http.get(
      `/orderitem/list/${selectedOrder._id}`
    );

    setOrderItems(res.data);
  };

  useEffect(() => {
    if (selectedOrder) {
      getOrderItem();
    }
  }, [selectedOrder]);

  const handlePrint = () => {
    window.print();
  };

  // Calculate totals from orderItems
  const subtotal = orderItems.reduce((sum, item) => {
    return sum + (parseFloat(item.subtotal) || 0);
  }, 0);

  // Get values from selectedOrder (with fallback to 0)

  const tax = parseFloat(selectedOrder?.tax_amount) || 0;
  const discount = parseFloat(selectedOrder?.discount_amount) || 0;
  const deliveryFee = parseFloat(selectedOrder?.delivery_fee) || 0;
  const packagingFee = parseFloat(selectedOrder?.packaging_fee) || 0;

  // Calculate total
  const total = subtotal + tax - discount + deliveryFee + packagingFee;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 print:bg-white print:p-0">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl mx-auto overflow-hidden print:shadow-none print:max-w-full print:rounded-none">

        {/* Header - Hidden in print */}
        <div className="p-4 border-b border-gray-100 flex justify-between items-center print:hidden bg-white">
          <h2 className="text-lg font-bold text-gray-800">🧾 Order Receipt</h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 cursor-pointer bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print
            </button>
            <button
              onClick={() => setSelectedOrder(null)}
              className="p-1.5 cursor-pointer hover:bg-gray-100 rounded-lg text-gray-500 hover:text-red-500 transition-colors text-lg"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Receipt Content */}
        <div className="p-6 max-h-[85vh] overflow-y-auto print:max-h-none print:p-4 bg-gray-50 print:bg-white">

          {/* ========== RECEIPT ========== */}
          <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 print:shadow-none print:border print:border-gray-300">

            {/* Receipt Header - Orange Gradient */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-xl font-bold">🧾 Order Receipt</h1>
                  <p className="text-sm opacity-90">Thank you for your order!</p>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-80">Order #{selectedOrder?.order_number || orderItems[0]?.Order_id}</p>
                  <p className="text-xs opacity-80">{new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                </div>
              </div>
            </div>

            {/* Receipt Body - Items List */}
            <div className="px-6 py-4">
              {orderItems.length === 0 ? (
                <p className="text-center text-gray-400 text-sm py-4">No items found</p>
              ) : (
                orderItems.map((item, index) => (
                  <div key={item._id}>
                    <div className="flex justify-between items-start py-3 border-b border-dashed border-gray-200 last:border-0">
                      <div className="flex-1">
                        <div className="flex items-start gap-2">
                          <span className="text-sm font-bold text-orange-500 min-w-[24px]">
                            {index + 1}
                          </span>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">
                              Item #{item.item_id}
                            </p>
                            <div className="text-xs text-gray-500 space-y-0.5 mt-0.5">
                              <p>Qty: {item.quantity}</p>
                              {item.addons_applied && (
                                <p className="text-gray-600">➕ {item.addons_applied}</p>
                              )}
                              {item.special_instructions && (
                                <p className="text-orange-600 italic text-[11px]">
                                  📝 {item.special_instructions}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right min-w-[80px]">
                        <p className="font-bold text-gray-800">₹{parseFloat(item.subtotal) || 0}</p>
                        <p className="text-[10px] text-gray-400">
                          ₹{parseFloat(item.unit_price) || 0} × {item.quantity}
                        </p>
                        {parseFloat(item.variant_price) > 0 && (
                          <p className="text-[10px] text-gray-400">+ ₹{parseFloat(item.variant_price) || 0}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Receipt Footer - Totals */}
            <div className="bg-gray-50 px-6 py-4 border-t-2 border-dashed border-gray-300">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">₹{tax.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Discount</span>
                  <span className="font-semibold text-green-600">-₹{discount.toFixed(2)}</span>
                </div>
              )}
              {deliveryFee > 0 && (
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span className="font-semibold">₹{deliveryFee.toFixed(2)}</span>
                </div>
              )}
              {packagingFee > 0 && (
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Packaging Fee</span>
                  <span className="font-semibold">₹{packagingFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold mt-2 pt-2 border-t border-gray-300">
                <span>Total</span>
                <span className="text-orange-500">₹{total.toFixed(2)}</span>
              </div>
            </div>

            {/* Receipt Bottom */}
            <div className="text-center py-3 text-[10px] text-gray-400 border-t border-gray-200">
              <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
              <p className="mt-1">📱 Scan QR to pay | Powered by YourStore</p>
              <p>Visit again! 🍽️</p>
            </div>
          </div>

          {/* ========== EXTRA ORDER DETAILS (Below Receipt) ========== */}
          <div className="max-w-md mx-auto mt-4 space-y-3">

            {/* Customer & Order Info */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 print:shadow-none print:border print:border-gray-300">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">📋 Order Details</h3>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <p><span className="text-gray-500">Customer ID:</span> <span className="font-medium">{selectedOrder.customer_id}</span></p>
                <p><span className="text-gray-500">Order Type:</span> <span className="font-medium">{selectedOrder.order_type}</span></p>
                <p><span className="text-gray-500">Status:</span>
                  <span className={`ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium ${selectedOrder.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                    selectedOrder.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                      selectedOrder.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                    }`}>
                    {selectedOrder.status}
                  </span>
                </p>
                <p><span className="text-gray-500">Payment:</span> <span className="font-medium">{selectedOrder.payment_method}</span></p>
                <p><span className="text-gray-500">Payment Status:</span>
                  <span className={`ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium ${selectedOrder.payment_status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                    {selectedOrder.payment_status}
                  </span>
                </p>
                <p><span className="text-gray-500">ETA:</span> <span className="font-medium">{selectedOrder.estimated_delivery_time} min</span></p>
                <p><span className="text-gray-500">Actual Delivery:</span> <span className="font-medium">{selectedOrder.actual_delivery_time} min</span></p>
              </div>
            </div>

            {/* Assignment */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 print:shadow-none print:border print:border-gray-300">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">👨‍🍳 Assignment</h4>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <p><span className="text-gray-500">Chef ID:</span> <span className="font-medium">{selectedOrder.assigned_chef_id}</span></p>
                <p><span className="text-gray-500">Delivery Partner:</span> <span className="font-medium">{selectedOrder.assigned_delivery_partner}</span></p>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 print:shadow-none print:border print:border-gray-300">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">📍 Delivery Address</h4>
              <p className="text-xs text-gray-700">{selectedOrder.delivery_address}</p>
            </div>

            {/* Special Instructions */}
            {selectedOrder.delivery_instructions && (
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 print:shadow-none print:border print:border-gray-300">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">🚚 Delivery Instructions</h4>
                <p className="text-xs text-gray-700">{selectedOrder.delivery_instructions}</p>
              </div>
            )}

            {selectedOrder.special_instructions && (
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 print:shadow-none print:border print:border-gray-300">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">📝 Special Instructions</h4>
                <p className="text-xs text-gray-700">{selectedOrder.special_instructions}</p>
              </div>
            )}

            {/* Footer */}
            <div className="text-center pt-2">
              <p className="text-[10px] text-gray-400">Thank you for your order! 🙏</p>
              <p className="text-[10px] text-gray-400 mt-0.5">For support, contact us at support@fooddelivery.com</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default OrderDetailsModal;