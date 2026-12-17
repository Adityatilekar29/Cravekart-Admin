import { useEffect, useState } from "react";
import { Package, Plus, X, Trash2, UploadCloud, Pencil, Eye } from "lucide-react";
import axios from "axios";
import AuthUser from "../Auth/AuthUser";
import { getImageUrl, IMG_URL } from "../Helper/url_helper";
import ProductForm from "../Forms/ProductForm";
import ProductsDetailsModal from "../components/ProductsDetailsModal";
function Products() {

    const [showModal, setShowModal] = useState(false);

    const [getfood, setGetfood] = useState([])

    const [selectedProduct, setSelectedProduct] = useState(null);

    const [isRefresh, setIsRefresh] = useState(0);

    const [product, setproduct] = useState({
        category: "",
        foodName: "",
        price: "",
        stock: "",
        image: "",
        rating: "",
        description: "",
        slug: "",
        short_description: "",
        compare_price: "",
        cost: "",
        sku: "",
        is_vegetarian: false,
        is_spicy: false,
        is_seasonal: false,
        is_active: true,
        is_featured: false,

        preparation_time: "",
        calories: "",

        ingredients: [],
        allergens: [],

        main_image: "",
        gallery_images: [],

        meta_title: "",
        meta_description: ""
    });

    const { https } = AuthUser();

    const getProducts = async () => {
        await https.get("/menu/list")
            .then((res) => {
                setGetfood(res.data)
            }).catch((err) => {
                console.log(err);
                console.log("Error Data");
            })
    }



    useEffect(() => {
        getProducts();
    }, [isRefresh])


    const deleteProduct = async (id) => {
        await https.delete(`/menu/delete/${id}`)

        setIsRefresh((prev) => prev + 1);
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                    <div className="bg-orange-500 p-2.5 rounded-xl">
                        <Package size={22} className="text-white" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-800">Products</h2>
                        <p className="text-gray-400 text-sm">Manage your food menu</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 cursor-pointer bg-gradient-to-r from-orange-500 to-orange-400 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-orange-200 hover:opacity-90 transition"
                >
                    <Plus size={18} /> Add Product
                </button>
            </div>
            <ProductForm
                showModal={showModal}
                setShowModal={setShowModal}
                product={product}
                setproduct={setproduct}
                isRefresh={isRefresh}
                setIsRefresh={setIsRefresh}
            />

            <ProductsDetailsModal
                selectedProduct={selectedProduct}
                setSelectedProduct={setSelectedProduct}
            />

            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Image</th>
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Food Name</th>
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Category</th>
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Price</th>
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Compare Price</th>
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Rating</th>
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Stock</th>
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Status</th>
                            <th className="p-4 text-center text-xs font-semibold text-gray-400 uppercase">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {getfood.length > 0 &&
                            getfood.map((p) => (
                                <tr
                                    key={p._id}
                                    className="border-b border-gray-100 hover:bg-orange-50 transition"
                                >
                                    {/* Product Image */}
                                    <td className="p-4 text-center">
                                        <img
                                            src={getImageUrl(p.main_image || p.image)}
                                            alt={p.foodName || "Product"}
                                            className="w-14 h-14 rounded-lg object-cover mx-auto"
                                        />
                                    </td>

                                    {/* Food Name */}
                                    <td className="p-4 text-center font-semibold">
                                        {p.foodName}

                                    </td>

                                    {/* Category */}
                                    <td className="p-4 text-center">
                                        {p.category}
                                    </td>

                                    {/* Price */}
                                    <td className="p-4 text-center font-semibold text-green-600">
                                        ₹{p.price}
                                    </td>

                                    {/* Compare Price */}
                                    <td className="p-4 text-center text-gray-500 line-through">
                                        ₹{p.compare_price}
                                    </td>

                                    {/* Rating */}
                                    <td className="p-4 text-center">
                                        ⭐ {p.rating}
                                    </td>

                                    {/* Stock */}
                                    <td className="p-4 text-center">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${p.stock === "Available"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {p.stock}
                                        </span>
                                    </td>

                                    {/* Active */}
                                    <td className="p-4 text-center">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs ${p.is_active
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {p.is_active ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    {/* Action */}
                                    <td className="p-4">
                                        <div className="flex justify-center items-center gap-2">
                                            <button
                                                onClick={() => setSelectedProduct(p)}
                                                className="text-blue-500 hover:text-blue-600 transition cursor-pointer"
                                                title="View"
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button title="edit" onClick={() => { setproduct(p); setShowModal(true) }}
                                                className="flex items-center cursor-pointer gap-1 text-orange-500 hover:text-orange-600"
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button onClick={() => deleteProduct(p._id)} title="delete"
                                                className="flex items-center cursor-pointer gap-1 text-red-500 hover:text-red-600"
                                            >
                                                <Trash2 size={16} />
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

export default Products;