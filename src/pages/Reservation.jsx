import { useEffect, useState } from "react";
import { CalendarCheck, Plus, X, Trash2, Clock, Users, Pencil, Eye } from "lucide-react";
import axios from "axios";
import AuthUser from "../Auth/AuthUser";
import ReservationForm from "../Forms/ReservationForm";
import ReservationDetailsModal from "../components/ReservationDetailsModal";

function Reservation() {

    const [showModal, setShowModal] = useState(false);
    
    const [showModaldata, setShowModaldata] = useState(false);

    const [selectedReservation, setSelectedReservation] = useState(null);

    const openModal = (item) => {
        setSelectedReservation(item)
        setShowModaldata(true)
    }
    const [reservation, setReservation] = useState([]);

    const { https } = AuthUser();

    const getReservation = async () => {

        await https.get('/reservation/list')

            .then((res) => {
                setReservation(res.data)
            }).catch((err) => {
                console.log(err);
                console.log("error");
            })
    }

    const [isRefresh, setIsRefresh] = useState(0)

    useEffect(() => {
        getReservation();
    }, [isRefresh])

    const [reservationData, setReservationData] = useState({
        customer_id: "",
        reservationName: "",
        date: "",
        reservation_time: "",
        end_time: "",
        number_of_guests: "",
        table_number: "",
        section: "",
        special_requests: "",
        status: "confirmed",
        contact_phone: "",
        is_recurring: true
    })

    const DeleteReservation = async (id) => {
        try {
            await https.delete(`/reservation/delete/${id}`)
            setIsRefresh((prev) => prev + 1);

            console.log("deleted", id);
        } catch (error) {
            console.log("error", error);

        }
    }


    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                    <div className="bg-orange-500 p-2.5 rounded-xl">
                        <CalendarCheck size={22} className="text-white" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-800">Reservations</h2>
                        <p className="text-gray-400 text-sm">Manage table bookings</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => setShowModal(true)}
                    className="flex items-center cursor-pointer gap-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-orange-200 hover:opacity-90 transition"
                >
                    <Plus size={18} /> New Reservation
                </button>
            </div>

            {/* Add Modal */}
            <ReservationForm
                showModal={showModal}
                setShowModal={setShowModal}
                reservationData={reservationData}
                setReservationData={setReservationData}
                setIsRefresh={setIsRefresh}
            />

            <div className="bg-white/70 w-full backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
                <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 text-xs text-gray-500 text-center">#</th>
                                <th className="px-4 py-2 text-xs text-gray-500 text-center">Customer</th>
                                <th className="px-4 py-2 text-xs text-gray-500 text-center">Date</th>
                                <th className="px-4 py-2 text-xs text-gray-500 text-center">Guests</th>
                                <th className="px-4 py-2 text-xs text-gray-500 text-center">Status</th>
                                <th className="px-4 py-2 text-xs text-gray-500 text-center">View</th>
                                <th className="px-4 py-2 text-xs text-gray-500 text-center">Edit</th>
                                <th className="px-4 py-2 text-xs text-gray-500 text-center">Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reservation.map((item, index) => (
                                <tr key={item._id} className="border-t border-gray-100 hover:bg-orange-50/30">
                                    <td className="px-4 py-2 text-sm text-center">{index + 1}</td>
                                    <td className="px-4 py-2 text-sm text-center">{item.reservationName}</td>
                                    <td className="px-4 py-2 text-sm text-center">
                                        {new Date(item.date).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 py-2 text-sm text-center">{item.number_of_guests}</td>
                                    <td className="px-4 py-2 text-sm text-center">
                                        <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs">
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="py-2 px-4 text-sm text-center">
                                        <button
                                            onClick={() => {
                                                setSelectedReservation(item);
                                                setShowModaldata(true);
                                            }}
                                            className="p-1.5 bg-orange-50 hover:bg-orange-100 text-orange-600 rounded"
                                        >
                                            <Eye size={16} />
                                        </button>
                                    </td>

                                    <td className="px-4 py-2 text-sm text-center">
                                        <button onClick={() => { setReservationData(item); setShowModal(true) }}
                                            className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded"
                                        >
                                            <Pencil size={16} />
                                        </button>
                                    </td>

                                    <td className="px-4 py-2 text-sm text-center">
                                        <button onClick={() => DeleteReservation(item._id)}
                                            className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
            <ReservationDetailsModal
                showModaldata={showModaldata}
                setShowModaldata={setShowModaldata}
                selectedReservation={selectedReservation}
            />
        </div>
    );
}

export default Reservation;