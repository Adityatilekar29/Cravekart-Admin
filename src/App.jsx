import { Routes, Route } from "react-router-dom";
import AdminLayout from "./components/AdminLayout";
import Dashboard from "./pages/DashboardPage";
import Orders from "./pages/OrdersPage";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Customers from "./pages/Customers";
import Login from "./pages/Login";
import Reservation from "./pages/Reservation";
import Chefs from "./pages/Chefs";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Reports from "./pages/Reports";
import AdminRegister from "./pages/AdminRegister";
import { Toaster } from 'react-hot-toast'
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  return (
    <>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register-admin" element={<AdminRegister />} />


        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

          <Route path="/admin" element={<AdminLayout />}>

            <Route index element={<Dashboard />} />

            <Route path="orders" element={<Orders />} />
            <Route path="products" element={<Products />} />
            <Route path="categories" element={<Categories />} />
            <Route path="reservation" element={<Reservation />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="chefs" element={<Chefs />} />
            <Route path="customers" element={<Customers />} />
            <Route path="reports" element={<Reports />} />
            <Route path="contact" element={<Contact />} />

          </Route>

        </Route>

      </Routes>
      
      <Toaster />
    </>
  );
}

export default App;