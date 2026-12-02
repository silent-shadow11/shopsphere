import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../../../lib/axios";
import { setAdminProduct } from "../../../redux/slice/AdminSilce";
import { Link } from "react-router-dom";

function AllProduct() {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get("/admin/getAllproductAdmin");
        const data = response?.data?.data || [];
        console.log("Latest product:", data[0]?.name, data[0]?.createdAt);
        dispatch(setAdminProduct(response?.data?.data || []));
      } catch (error) {
        console.error(error);
      }
    };
    fetchProduct();
  }, []);
  const product = useSelector((state) => state.admin.adminproduct);
  console.log(product);

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-10 smp:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Link
          to={"/admin"}
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600"
        >
          <span aria-hidden="true">←</span> Back to overview
        </Link>

        <header className="mt-6 flex flex-col justify-between gap-5 border-b border-stone-300 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
              PRODUCT CATALOG
            </p>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">
              All products
            </h1>
            <p className="mt-3 text-sm text-stone-600">
              Keep your store catalog organized and up to date.
            </p>
          </div>
          <Link to={"/addToProduct"}>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white">
              <span aria-hidden="true">+</span> Add a product
            </span>
          </Link>
        </header>

        <section
          className="mt-8 border border-stone-200 bg-white"
          aria-label="Product catalog"
        >
          <div className="flex flex-col gap-4 border-b border-stone-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="text-sm text-stone-500">
              <span className="font-medium text-stone-900">
                {product?.length || 0} products
              </span>{" "}
              in your catalog
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <p className="w-full rounded-full border border-stone-300 px-4 py-2.5 text-sm text-stone-400 sm:w-56">
                Search products
              </p>
              <p className="rounded-full border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700">
                All categories
              </p>
            </div>
          </div>

          <div className="hidden grid-cols-[minmax(240px,2fr)_1fr_1fr_1fr_auto] gap-5 border-b border-stone-200 bg-stone-50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-stone-500 lg:grid">
            <p>Product</p>
            <p>Category</p>
            <p>Price</p>
            <p>Inventory</p>
            <p className="text-right">Action</p>
          </div>

          {product.map((item, index) => {
            return (
              <div
                key={item._id}
                className="divide-y divide-stone-200"
              >
                <article className="grid gap-4 p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6 lg:grid-cols-[minmax(240px,2fr)_1fr_1fr_1fr_auto] lg:gap-5">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#e8ddd0] text-2xl">
                      <img
                        src={item.images?.[0]?.url}
                        alt={item.name}
                      />
                    </div>

                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-medium text-stone-900">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-xs text-stone-500">
                        SKU · {item.sku}
                      </p>

                      <p className="mt-1 text-xs text-stone-500">
                        Qty: {item.stock ?? 0}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-stone-600">
                    <span className="mr-2 text-xs text-stone-400 lg:hidden">
                      Category
                    </span>
                    {item.category?.name}
                  </p>

                  <p className="text-sm font-medium text-stone-900">
                    <span className="mr-2 text-xs font-normal text-stone-400 lg:hidden">
                      Price
                    </span>
                    ₹{item.price}
                  </p>

                  <p className="text-sm text-emerald-800">
                    <span className="mr-2 text-xs text-stone-400 lg:hidden">
                      Inventory
                    </span>
                    {item.stock} in stock
                  </p>

                  <Link
                    to={`/admin/editProduct/${item._id}`}
                    className="w-fit text-left text-sm font-medium text-stone-700 underline-offset-2 hover:underline lg:text-right"
                  >
                    Edit product
                  </Link>
                </article>
              </div>
            );
          })}
          <div className="flex flex-col gap-3 border-t border-stone-200 p-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-stone-500">Showing 1–4 of 12 products</p>
            <div className="flex gap-2">
              <span className="rounded-full border border-stone-300 px-4 py-2 text-stone-400">
                Previous
              </span>
              <span className="rounded-full border border-stone-300 px-4 py-2 font-medium text-stone-700">
                Next
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default AllProduct;
