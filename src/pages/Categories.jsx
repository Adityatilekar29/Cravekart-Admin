import { useState, useEffect } from "react";
import { Tags, Plus, Pencil, Trash2 } from "lucide-react";
import AuthUser from "../Auth/AuthUser";
import { getImageUrl } from "../Helper/url_helper";
import CategoryForm from "../Forms/CategoryForm";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const { https } = AuthUser();

  const getCategories = async () => {
    await https
      .get("/category/list")
      .then((res) => {
        setCategories(res.data);
      })
      .catch((err) => {
        console.log(err);
        console.log("error");
      });
  };

  const [isRefresh, setIsRefresh] = useState(0);

  useEffect(() => {
    getCategories();
  }, [isRefresh]);

  const [categoryData, setCategoryData] = useState({
    name: "",
    image_url: "",
    description: "",
    icon: "",
    slug: "",
    parent_id: "",
    is_featured: true,
    is_active: true,
    sort_order: "",
  });

  const DeleteCategory = async (id) => {
    await https.delete(`/category/delete/${id}`);
    setIsRefresh((prev) => prev + 1);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-orange-500 p-2.5 rounded-xl">
          <Tags size={22} className="text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-gray-800">Categories</h2>
          <p className="text-gray-400 text-sm">Organize your menu items</p>
        </div>
      </div>

      <form className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search category..."
          className="border border-gray-200 rounded-xl px-4 py-2.5 flex-1 focus:outline-none focus:ring-2 focus:ring-orange-300"
        />
        <button
          onClick={() => setShowModal(true)}
          type="button"
          className="flex items-center cursor-pointer gap-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-orange-200 hover:opacity-90 transition"
        >
          <Plus size={18} /> Add
        </button>
      </form>

      {/* Add Modal */}
      <CategoryForm
        showModal={showModal}
        setShowModal={setShowModal}
        categoryData={categoryData}
        setCategoryData={setCategoryData}
        setIsRefresh={setIsRefresh}
      />

      <div className="grid sm:grid-cols-1 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {categories.length > 0 &&
          categories.map((data, key) => (
            <div
              key={data._id || key}
              className="bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-20 bg-gray-100">
                {data.image_url ? (
                  <img
                    src={getImageUrl(data.image_url)}
                    alt={data.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-100 to-orange-200">
                    <span className="text-5xl">📁</span>
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-2 right-2 flex flex-col gap-1">
                  {data.is_featured && (
                    <span className="px-2 py-0.5 bg-yellow-500 text-white rounded-lg text-[10px] font-semibold shadow-md">
                      Featured
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold shadow-md ${data.is_active
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                      }`}
                  >
                    {data.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-3">
                <h3 className="font-bold text-gray-800 text-base truncate">
                  {data.name}
                </h3>
                {data.description && (
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {data.description}
                  </p>
                )}

                <div className="mt-2 text-xs text-gray-400 space-y-0.5">
                  <p>
                    <span className="font-medium text-gray-500">Slug:</span>{" "}
                    {data.slug}
                  </p>
                  <p>
                    <span className="font-medium text-gray-500">Parent:</span>{" "}
                    {data.parent_id || "None"}
                  </p>
                  <p>
                    <span className="font-medium text-gray-500">
                      sort order:
                    </span>{" "}
                    {data.sort_order || "None"}
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 mt-3 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => {
                      setCategoryData(data);
                      setShowModal(true);
                    }}
                    className="flex-1 cursor-pointer bg-orange-50 hover:bg-orange-100 text-orange-600 text-xs font-medium py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>
                  <button
                    onClick={() => DeleteCategory(data._id)}
                    className="flex-1 cursor-pointer bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Categories;