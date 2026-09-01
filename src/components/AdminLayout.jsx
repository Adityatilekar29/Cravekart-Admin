import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, ShoppingBag, Package, Tags, Users, UtensilsCrossed, LogIn, BarChart3, Phone, ChefHat, CalendarCheck, Star, LogOut } from "lucide-react";
import AuthUser from "../Auth/AuthUser";
import { useState } from "react";
import { useEffect } from "react";
import { IMG_URL } from "../Helper/url_helper";

function AdminLayout() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl mb-2 font-medium transition-all no-underline ${isActive
      ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-md shadow-orange-200"
      : "text-gray-500 hover:bg-orange-50 hover:text-orange-500"
    }`;


  const { http } = AuthUser();

  const [admin, setAdmin] = useState(null);

  useEffect(() => {

    const GetMe = async () => {

      try {

        const token = localStorage.getItem("admintoken");

        console.log("TOKEN:", token);

        const res = await http.get("/getme", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        console.log("GETME RESPONSE:", res);
        console.log("GETME DATA:", res.data);

        setAdmin(res.data.admin);

      } catch (error) {

        console.log("GETME ERROR:", error);
        console.log("ERROR RESPONSE:", error.response);
        console.log("ERROR DATA:", error.response?.data);

      }
    };

    GetMe();

  }, []);


  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("admintoken");
    localStorage.removeItem("admin");

    navigate("/login")
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-orange-50 via-gray-50 to-blue-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white/80 backdrop-blur-sm border-r border-gray-100 p-5 flex flex-col">

        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="bg-orange-500 p-2 rounded-lg">
            <UtensilsCrossed size={22} className="text-white" />
          </div>
          <Link to="/">
            <h1 className="text-xl font-extrabold text-gray-800">
              Food<span className="text-orange-500">Admin</span>
            </h1>
          </Link>
        </div>

        <nav className="flex-1">

          <NavLink to="/admin" end className={linkClass}>
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>

          <NavLink to="/admin/orders" className={linkClass}>
            <ShoppingBag size={20} /> Orders
          </NavLink>

          <NavLink to="/admin/products" className={linkClass}>
            <Package size={20} /> Products
          </NavLink>

          <NavLink to="/admin/categories" className={linkClass}>
            <Tags size={20} /> Categories
          </NavLink>

          <NavLink to="/admin/reservation" className={linkClass}>
            <CalendarCheck size={20} /> Reservation
          </NavLink>

          <NavLink to="/admin/reviews" className={linkClass}>
            <Star size={20} /> Reviews
          </NavLink>

          <NavLink to="/admin/chefs" className={linkClass}>
            <ChefHat size={20} /> Chefs
          </NavLink>

          <NavLink to="/admin/customers" className={linkClass}>
            <Users size={20} /> Customers
          </NavLink>

          <NavLink to="/admin/reports" className={linkClass}>
            <BarChart3 size={20} /> Reports
          </NavLink>

          <NavLink to="/admin/contact" className={linkClass}>
            <Phone size={20} /> Contact
          </NavLink>



          <button
            onClick={handleLogout}
            className="flex cursor-pointer items-center gap-3 px-4 py-3 rounded-xl mb-2 font-medium transition-all text-gray-500 hover:bg-red-50 hover:text-red-500 w-full"
          >
            <LogOut size={20} />
            Logout
          </button>

        </nav>
        {admin && (
          <div className="mt-4 border-t border-gray-100 pt-4">

            <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 p-3">

              {/* Profile Image */}
              <div className="relative shrink-0">

                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-md bg-orange-100">
                  <img
                    src={IMG_URL + admin.profile_image}
                    alt={admin.full_name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Online dot */}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>

              </div>


              {/* Admin Details */}
              <div className="min-w-0 flex-1">

                <p className="text-sm font-bold text-gray-800 truncate">
                  {admin.full_name}
                </p>

                <p className="text-xs text-gray-400 truncate">
                  {admin.email}
                </p>

                <div className="mt-1">
                  <span className="inline-flex items-center rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-semibold text-orange-600">
                    {admin.role}
                  </span>
                </div>

              </div>

            </div>

          </div>
        )}
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;