import { useEffect, useState } from "react";
import { ChefHat, Plus, X, Trash2, Star, Mail, Phone, Pencil, Clock } from "lucide-react";
import AuthUser from "../Auth/AuthUser";
import { IMG_URL } from "../Helper/url_helper";
import ChefForm from "../Forms/ChefForm";

function Chefs() {
  // const [chefs, setChefs] = useState([
  //   { id: 1, name: "Rakesh Kumar", specialty: "North Indian", experience: 8, email: "rakesh@food.com", phone: "9876543210", rating: 4.8 },
  //   { id: 2, name: "Sneha Deshmukh", specialty: "Continental", experience: 5, email: "sneha@food.com", phone: "9876543211", rating: 4.6 },
  //   { id: 3, name: "Vikram Singh", specialty: "Chinese", experience: 6, email: "vikram@food.com", phone: "9876543212", rating: 4.7 },
  // ]);

  const [showModal, setShowModal] = useState(false);


  const [selectedChef, setSelectedChef] = useState(null);

  const { https } = AuthUser();

  const [chefs, setChefs] = useState([])

  const getChefs = async () => {
    await https.get("/chef/list").then((res) => {
      setChefs(res.data)
    })
  }



  const [chefData, setChefData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    specialty: "",
    profile_image: "",
    bio: "",
    experience_years: "",
    is_active: true,
    shift_timing: "",
    rating: "",
    total_orders_prepared: "",
  })

  const [isRefresh, setIsRefresh] = useState(0)

  useEffect(() => {
    getChefs();
  }, [isRefresh])


  const DeleteChef = async (id) => {
    await https.delete(`/chef/delete/${id}`);
    setIsRefresh((prev) => prev + 1)
  }
  
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2.5 rounded-xl">
            <ChefHat size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-gray-800">Chefs</h2>
            <p className="text-gray-400 text-sm">Manage your kitchen team</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex cursor-pointer items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-orange-200 hover:opacity-90 transition"
        >
          <Plus size={18} /> Add Chef
        </button>
      </div>

      {/* Add Modal */}
      <ChefForm
        showModal={showModal}
        setShowModal={setShowModal}
        chefData={chefData}
        setChefData={setChefData}
        setIsRefresh={setIsRefresh}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {chefs.map((chef) => (
          <div
            key={chef._id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            {/* Top Section */}
            <div className="p-5">

              <div className="flex items-center gap-4">

                {/* Profile Image */}
                <div className="w-16 h-16 rounded-full overflow-hidden bg-orange-100 flex items-center justify-center shrink-0">
                  {chef.profile_image ? (
                    <img
                      src={IMG_URL + "/" + chef.profile_image}
                      alt={chef.first_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xl font-bold text-orange-500">
                      {chef.first_name?.charAt(0)}
                    </span>
                  )}
                </div>

                {/* Name */}
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">

                    <h3 className="font-bold text-lg text-gray-800">
                      {chef.first_name} {chef.last_name}
                    </h3>

                    {/* Status */}
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${chef.is_active
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                        }`}
                    >
                      {chef.is_active ? "Active" : "Inactive"}
                    </span>

                  </div>

                  <p className="text-sm text-orange-500 font-medium mt-1">
                    {chef.specialty}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-2">
                    <Star
                      size={15}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="text-sm font-semibold text-gray-700">
                      {chef.rating || "New"}
                    </span>

                    <span className="text-xs text-gray-400 ml-1">
                      • {chef.experience_years || 0} yrs experience
                    </span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 my-5"></div>

              {/* Chef Details */}
              <div className="space-y-3">

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <Mail size={16} className="text-orange-400" />
                  <span className="truncate">{chef.email}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <Phone size={16} className="text-orange-400" />
                  <span>{chef.phone}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <Clock size={16} className="text-orange-400" />
                  <span>{chef.shift_timing || "Not Assigned"}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <ChefHat size={16} className="text-orange-400" />
                  <span>
                    {chef.total_orders_prepared || 0} Orders Prepared
                  </span>
                </div>

              </div>
            </div>

            {/* Bottom Buttons */}

            <div className="border-t border-gray-100 px-5 py-3 flex items-center justify-end gap-3 bg-gray-50/50">

              <button onClick={() => { setChefData(chef); setShowModal(true) }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-orange-500 hover:bg-orange-50 font-medium text-sm transition"
              >
                <Pencil size={15} />
                Edit
              </button>

              <button onClick={() => DeleteChef(chef._id)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 font-medium text-sm transition"
              >
                <Trash2 size={15} />
                Remove
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chefs;