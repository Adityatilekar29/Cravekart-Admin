import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import AuthUser from "../Auth/AuthUser";
import { useEffect, useState } from "react";
import ContactDetailsModal from "../components/ContactDetailsModal";


function Contact() {
  const [contacts, setContacts] = useState([])

  const { http } = AuthUser();

  const [selectConatct, setSelectContact] = useState(null)

  const getContact = async () => {

    try {
      await http.get("/contact/list").then((res) => {
        setContacts(res.data)
      })
    } catch (error) {
      console.log("error", error);
    }

  }
  const [isRefresh, setIsRefresh] = useState(0)

  useEffect(() => {
    getContact();
  }, [isRefresh])

  const deleteContact = async (id) => {
    await http.delete(`/contact/delete/${id}`)
    setIsRefresh((prev) => prev + 1)
  }

  return (
    <div>

      <ContactDetailsModal
        selectConatct={selectConatct}
        setSelectContact={setSelectContact}
      />


      <div className="flex items-center gap-3 mb-8">
        <div className="bg-orange-500 p-2.5 rounded-xl">
          <MessageCircle size={22} className="text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-gray-800">Contact</h2>
          <p className="text-gray-400 text-sm">Customer inquiries aani messages</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center mb-4 shadow-md">
            <Mail size={20} className="text-white" />
          </div>
          <p className="text-sm text-gray-400">Email</p>
          <h3 className="text-lg font-bold text-gray-800 mt-1">support@foodadmin.com</h3>
        </div>
        <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-500 to-green-400 flex items-center justify-center mb-4 shadow-md">
            <Phone size={20} className="text-white" />
          </div>
          <p className="text-sm text-gray-400">Phone</p>
          <h3 className="text-lg font-bold text-gray-800 mt-1">+91 98765 43210</h3>
        </div>
        <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-400 flex items-center justify-center mb-4 shadow-md">
            <MapPin size={20} className="text-white" />
          </div>
          <p className="text-sm text-gray-400">Address</p>
          <h3 className="text-lg font-bold text-gray-800 mt-1">Andheri West, Mumbai, MH</h3>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer ID</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((msg) => (
              <tr
                key={msg._id}
                className="border-b border-gray-100 hover:bg-orange-50/50 transition-colors duration-200"
              >
                <td className="p-4 text-sm font-medium text-gray-900">{msg.customer_id}</td>
                <td className="p-4 text-sm font-medium text-gray-900">{msg.full_name}</td>
                <td className="p-4 text-sm text-gray-600">{msg.email}</td>
                
                <td className="p-4">
                  <div className="flex items-center justify-center gap-2">
                    {/* View Button */}
                    <button
                      onClick={() => setSelectContact(msg)}
                      className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                      title="View Details"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>

                    {/* Delete Button */}
                    <button onClick={() => deleteContact(msg._id)}
                      className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200"
                      title="Delete"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Contact;