import {
  CaretLeftIcon,
  CaretRightIcon,
  Plus,
  SlidersHorizontal,
} from "@phosphor-icons/react";
import api from "../../lib/axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "../../redux/slice/AuthSilce";
import { setProduct } from "../../redux/slice/ProductSilce";
import { setProductLoading } from "../../redux/slice/LoadingSilce";
import ProductLoader from "../loaders/ProductLoadder";
import Skeleton from "../loaders/Skeleton";

function Shop() {
  const [isAdding, setIsAdding] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchName = searchParams.get("searchName");
  const productLoadding = useSelector((state) => state.loading.productLoading);
  const categoryLoading = useSelector((state) => state.loading.categoryLoading);
  const page = Number(searchParams.get("page")) || 1;
  const [hasnextpage, setHasnextpage] = useState(true);

  const dispatch = useDispatch();
  const { id } = useParams();
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let response;
        dispatch(setProductLoading(true));
        if (searchName) {
          try {
            response = await api.get("/users/product/search", {
              params: { searchName, page },
            });
          } catch (error) {
            toast.error("Product fetched failed...");
          }
        } else if (id !== "all") {
          response = await api.get(`/users/getallCategoryProduct/${id}`, {
            params: { page: page },
          });
        } else {
          response = await api.get("/users/getallproduct", {
            params: { page: page },
          });
        }
        setHasnextpage(response?.data?.data?.hasnextpage);
        dispatch(setProduct(response?.data?.data?.product || []));
      } catch (error) {
        console.error(error);
      } finally {
        dispatch(setProductLoading(false));
      }
    };

    fetchProducts();
  }, [id, searchName, dispatch, page]);
  const categories = useSelector((state) => state.category.categories);
  const products = useSelector((state) => state.product.products);
  const isLoading = productLoadding || categoryLoading;

  const handleaddTocart = async (product) => {
    if (isAdding) return;
    console.log(product);
    const productId = product?._id;
    const quantity = 1;
    try {
      setIsAdding(true);
      const response = await api.post("/cart/addTocart", {
        productId,
        quantity,
      });
      dispatch(setCart(response?.data?.data || []));
      toast.success("🛒 Product Added to Cart!");
    } catch (error) {
      if (error.status === 401) {
        toast.error("Unauthorized Access..");
      } else {
        toast.error(
          error?.response?.data?.message ||
            error?.message ||
            "❌ Failed to Add to Cart",
        );
      }
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F6F2] px-5 py-10 text-[#1C1917] sm:px-8 sm:py-16">
      <section className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#064E3B]">
          THE SHOPSPHERE EDIT
        </p>
        <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">
              Find your{" "}
              <span className="font-serif italic text-[#064E3B]">
                good stuff.
              </span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#78716C]">
              Thoughtfully chosen pieces for the everyday moments that matter
              most.
            </p>
          </div>
          {isLoading ? (
            <Skeleton className="h-4 w-48 rounded-full" />
          ) : (
            <p className="text-sm text-[#78716C]">
              Showing {products?.length} carefully selected pieces
            </p>
          )}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-y border-[#E7E5E4] py-4 lg:flex-row lg:items-center lg:justify-between">
          {!searchName ? (
            <div className="category-scrollbar flex gap-2 overflow-x-auto pb-2 lg:pb-1">
              {categoryLoading ? (
                Array.from({ length: 6 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    className="h-9 w-24 shrink-0 rounded-full"
                  />
                ))
              ) : (
                <>
                  <Link
                    to={"/shop/all?page=1"}
                    key="all"
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                      id === "all" ?
                        "bg-[#064E3B] text-white"
                      : "border border-[#E7E5E4] bg-white text-[#78716C] hover:border-[#064E3B] hover:text-[#064E3B]"
                    }`}
                    // onClick={() => setPage(1)}
                  >
                    All
                  </Link>
                  {categories.map((category, index) => (
                    <Link
                      to={`/shop/${category?._id}?page=1`}
                      key={category._id}
                      className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                        category._id === id ?
                          "bg-[#064E3B] text-white"
                        : "border border-[#E7E5E4] bg-white text-[#78716C] hover:border-[#064E3B] hover:text-[#064E3B]"
                      }`}
                      // onClick={() => setPage(1)}
                    >
                      {category.name}
                    </Link>
                  ))}
                </>
              )}
            </div>
          ) : (
            <h1 className="text-3xl font-bold tracking-tight text-[#064E3B] sm:text-4xl">
              {searchName ?
                searchName.charAt(0).toUpperCase() + searchName.slice(1)
              : ""}
            </h1>
          )}
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E7E5E4] bg-white px-4 py-2 text-sm font-medium text-[#1C1917] transition hover:border-[#064E3B] hover:text-[#064E3B]"
          >
            <SlidersHorizontal
              aria-hidden="true"
              size={17}
            />
            Filter & sort
          </button>
        </div>

        {isLoading ? (
          <ProductLoader />
        ) : (
          <>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
              {products.map((product) => (
                <article key={product?._id}>
                  <div className="group relative">
                    <Link
                      to={`/productDetails/${product?._id}`}
                      className="block aspect-[4/5] overflow-hidden bg-stone-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#064E3B]"
                    >
                      <img
                        src={product?.images?.[0].url}
                        alt={product?.name}
                        className="size-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {product?.badge && (
                        <span className="absolute left-3 top-3 bg-[#C9A227] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white sm:left-4 sm:top-4">
                          {product?.badge}
                        </span>
                      )}
                    </Link>
                    <button
                      disabled={isAdding}
                      type="button"
                      onClick={() => handleaddTocart(product)}
                      aria-label={`Add ${product?.name} to cart`}
                      className="absolute bottom-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-white text-[#064E3B] shadow-sm transition hover:bg-[#064E3B] hover:text-white focus-visible:bg-[#064E3B] focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] sm:bottom-4 sm:right-4"
                    >
                      <Plus
                        aria-hidden="true"
                        size={20}
                      />
                    </button>
                  </div>
                  <div className="flex justify-between gap-3 pt-3">
                    <div>
                      <p className="text-sm font-medium text-[#1C1917]">
                        {product?.name}
                      </p>
                      <p className="mt-1 text-xs text-[#78716C]">
                        {product?.category?.name}
                      </p>
                    </div>
                    <p className="whitespace-nowrap text-sm font-medium text-[#1C1917]">
                      ₹
                      {Number(
                        product?.discount_price || product.price || 0,
                      ).toLocaleString("en-IN")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div className="flex justify-between items-center mt-5">
              <button
                onClick={() =>
                  setSearchParams((prev) => {
                    prev.set("page", page - 1);
                    return prev;
                  })
                }
                disabled={page === 1}
                className="flex items-center justify-center gap-2 px-5 py-2.5
  bg-white text-gray-700 text-sm font-medium
  border border-gray-300 rounded-lg shadow-sm
  enabled:hover:bg-[#c0af6c] enabled:hover:text-black
  enabled:bg-[#F7F6F2] enabled:active:scale-95
  transition-all duration-200 cursor-pointer
  disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <CaretLeftIcon
                  size={18}
                  weight="bold"
                />
                Prev
              </button>
              <button
                // onClick={() => setPage((prev) => prev + 1)}
                onClick={() =>
                  setSearchParams((prev) => {
                    prev.set("page", page + 1);
                    return prev;
                  })
                }
                disabled={!hasnextpage}
                className="flex items-center justify-center gap-2 px-5 py-2.5
  bg-white text-gray-700 text-sm font-medium
  border border-gray-300 rounded-lg shadow-sm
  enabled:hover:bg-[#c0af6c] enabled:hover:text-black
  enabled:hover:bg-[#c0af6c] enabled:active:scale-95
  transition-all duration-200 cursor-pointer
  disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
                <CaretRightIcon
                  size={18}
                  weight="bold"
                />
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default Shop;
