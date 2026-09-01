import React from "react";
import {
    Mail,
    Phone,
    User,
    MessageSquare,
    Tag,
    CalendarDays,
    UserCheck,
    Flag,
    CircleCheck,
    X,
} from "lucide-react";

const ContactDetailsModal = ({ selectConatct, setSelectContact }) => {

    if (!selectConatct) return null;

    // First Letter
    const firstLetter = selectConatct.full_name
        ? selectConatct.full_name.charAt(0).toUpperCase()
        : "U";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

            {/* ================= MODAL ================= */}
            <div
                className="
                    w-full
                    max-w-3xl
                    h-[90vh]
                    bg-white
                    rounded-2xl
                    shadow-2xl
                    overflow-hidden
                    flex
                    flex-col
                "
            >

                {/* ================= HEADER ================= */}
                <div className="shrink-0 bg-white px-7 py-5 border-b border-gray-100 flex items-center justify-between">

                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Contact Details
                        </h2>

                        <p className="text-sm text-gray-400 mt-1">
                            Complete contact information
                        </p>
                    </div>


                    {/* Close Button */}
                    <button
                        onClick={() => setSelectContact(null)}
                        className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition"
                    >
                        <X size={24} />
                    </button>

                </div>


                {/* ================================================= */}
                {/* SCROLLABLE AREA */}
                {/* ================================================= */}

                <div className="flex-1 min-h-0 overflow-y-auto">


                    {/* ================= PROFILE ================= */}

                    <div className="px-7 py-5 bg-orange-50/50 flex items-center gap-4">

                        {/* Avatar */}
                        <div className="w-16 h-16 shrink-0 rounded-full bg-orange-500 text-white flex items-center justify-center text-2xl font-bold shadow-md">

                            {firstLetter}

                        </div>


                        {/* Name & Email */}
                        <div className="min-w-0">

                            <h3 className="text-xl font-bold text-slate-800">
                                {selectConatct.full_name || "Unknown User"}
                            </h3>

                            <p className="text-gray-500 mt-1 break-all">
                                {selectConatct.email || "Email not available"}
                            </p>

                        </div>

                    </div>


                    {/* ================= BODY ================= */}

                    <div className="p-6">


                        {/* ================= PHONE + EMAIL ================= */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                            {/* Phone */}
                            <div className="bg-gray-50 rounded-xl p-4">

                                <div className="flex items-center gap-2 text-gray-400">

                                    <Phone
                                        size={16}
                                        className="text-pink-500"
                                    />

                                    <span className="text-xs font-bold uppercase tracking-wide">
                                        Phone
                                    </span>

                                </div>


                                <p className="mt-2 text-base font-semibold text-slate-700">
                                    {selectConatct.phone || "Not Available"}
                                </p>

                            </div>


                            {/* Email */}
                            <div className="bg-gray-50 rounded-xl p-4">

                                <div className="flex items-center gap-2 text-gray-400">

                                    <Mail
                                        size={16}
                                        className="text-blue-500"
                                    />

                                    <span className="text-xs font-bold uppercase tracking-wide">
                                        Email
                                    </span>

                                </div>


                                <p className="mt-2 text-base font-semibold text-slate-700 break-all">
                                    {selectConatct.email || "Not Available"}
                                </p>

                            </div>

                        </div>


                        {/* ================= CUSTOMER ID ================= */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                            <div className="mt-4 bg-gray-50 rounded-xl p-4">

                                <div className="flex items-center gap-2 text-gray-400">

                                    <User
                                        size={16}
                                        className="text-purple-500"
                                    />

                                    <span className="text-xs font-bold uppercase tracking-wide">
                                        Customer ID
                                    </span>

                                </div>


                                <p className="mt-2 text-base font-semibold text-slate-700 break-all">
                                    {selectConatct.customer_id || "Not Available"}
                                </p>

                            </div>


                            {/* ================= SUBJECT ================= */}

                            <div className="mt-4 bg-gray-50 rounded-xl p-4">

                                <div className="flex items-center gap-2 text-gray-400">

                                    <MessageSquare
                                        size={16}
                                        className="text-orange-500"
                                    />

                                    <span className="text-xs font-bold uppercase tracking-wide">
                                        Subject
                                    </span>

                                </div>


                                <p className="mt-2 text-base font-semibold text-slate-700">
                                    {selectConatct.subject || "No Subject"}
                                </p>

                            </div>

                        </div>


                        {/* ================================================= */}
                        {/* CATEGORY + STATUS + PRIORITY */}
                        {/* ================================================= */}

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">


                            {/* ================= MESSAGE ================= */}

                            <div className="mt-4 bg-gray-50 rounded-xl p-5">

                                <div className="flex items-center gap-2 text-gray-400">

                                    <MessageSquare
                                        size={16}
                                        className="text-pink-500"
                                    />

                                    <span className="text-xs font-bold uppercase tracking-wide">
                                        Message
                                    </span>

                                </div>


                                <p className="mt-3 text-sm leading-6 text-slate-600 whitespace-pre-wrap break-words">
                                    {selectConatct.message_text || "No message available."}
                                </p>

                            </div>


                            {/* Bottom Space */}
                            <div className="h-2"></div>

                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default ContactDetailsModal;