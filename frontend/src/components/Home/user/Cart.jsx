import { useEffect, useState } from "react";
import { Minus, MinusIcon, Plus, PlusIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../../../lib/axios";
import { setCart, setLoading } from "../../../redux/slice/AuthSilce";
import { toast } from "react-toastify";
import { setCartLoading } from "../../../redux/slice/LoadingSilce";

function Cart() {
  const [loading, setloading] = useState(false);
  const items = useSelector((state) => state.auth.cart);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!items) {
      const fetchCart = async () => {
        dispatch(setCartLoading(true));

        try {
          const response = await api.get("/cart/getcart");

          dispatch(setCart(response?.data?.data || []));
        } catch (error) {
          console.error(error);
        } finally {
          dispatch(setCartLoading(false));
        }
      };

      fetchCart();
    }
  }, [items, dispatch]);
  console.log(items?.items);
  const allCart = items?.items || [];
  // console.log(allCart?.[0]?.product.images?.[0]?.url);
  const subtotal = allCart.reduce((acc, order) => {
    return acc + order.quantity * order.price;
  }, 0);

  async function updateQuantity(id, quantity) {
    setloading(true);
    try {
      const response = await api.post(`cart/addTocart`, {
        productId: id,
        quantity: quantity,
      });
      console.log(response?.data?.data);

      dispatch(setCart(response?.data?.data || []));
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong",
      );
    } finally {
      setloading(false);
    }
  }

  async function removeItem(id) {
    try {
      setloading(true);
      const response = await api.delete(`cart/removeCart/${id}`);
      dispatch(setCart(response?.data?.data || []));
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong",
      );
    } finally {
      setloading(false);
    }
  }

  return (
    <main
      id="bag"
      className="min-h-[60vh] bg-[#f7f6f2] px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 border-b border-stone-300 pb-6 sm:mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
            YOUR GOOD FINDS
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">
            Shopping{" "}
            <span className="font-serif italic text-emerald-800">bag.</span>
          </h1>
          <p className="mt-3 text-sm text-stone-500">
            {allCart.length} {allCart.length === 1 ? "item" : "items"} in your
            bag
          </p>
        </div>

        {allCart.length === 0 ?
          <div className="border border-stone-200 bg-white px-6 py-16 text-center">
            <p className="font-serif text-2xl italic text-stone-800">
              Your bag is taking a little breather.
            </p>
            <p className="mt-2 text-sm text-stone-500">
              Find something lovely to bring home.
            </p>
            <Link
              to="/shop/all"
              className="mt-6 inline-flex rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              Continue shopping
            </Link>
          </div>
        : <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="divide-y divide-stone-200 border-y border-stone-200 bg-white px-5 sm:px-7">
              {allCart.map((item) => (
                <article
                  key={item._id}
                  className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6 sm:py-7"
                >
                  <Link
                    to={`/productDetails/${item.product._id}`}
                    className="block h-28 w-24 overflow-hidden bg-stone-100 sm:h-36 sm:w-28"
                  >
                    <img
                      src={item?.product?.images?.[0]?.url}
                      alt={item.name}
                      className="size-full object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-xs text-stone-500">{item.category}</p>
                      <h2 className="mt-1 text-base font-medium text-stone-900 sm:text-lg">
                        {item.name}
                      </h2>
                      <button
                        disabled={loading}
                        type="button"
                        onClick={() => removeItem(item.product._id)}
                        className="mt-3 text-xs text-stone-500 underline decoration-stone-300 underline-offset-4 transition hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                      <div className="inline-flex items-center border border-stone-300">
                        <button
                          disabled={loading}
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => updateQuantity(item.product._id, -1)}
                          className="inline-flex h-9 w-9 items-center justify-center text-stone-600 transition hover:bg-stone-100"
                        >
                          <MinusIcon
                            aria-hidden="true"
                            size={16}
                          />
                        </button>
                        <span className="w-8 text-center text-sm text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          disabled={loading}
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => updateQuantity(item.product._id, 1)}
                          className="inline-flex h-9 w-9 items-center justify-center text-stone-600 transition hover:bg-stone-100"
                        >
                          <PlusIcon
                            aria-hidden="true"
                            size={16}
                          />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-stone-900">
                        ₹
                        {(item.price * item.quantity).toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit border border-stone-200 bg-white p-5 sm:p-6 xl:sticky xl:top-6">
              <h2 className="text-lg font-medium text-stone-900">
                Order summary
              </h2>
              <div className="mt-5 space-y-3 border-b border-stone-200 pb-5 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>
                    ₹
                    {subtotal.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span>
                    {subtotal >= 75 ? "Free" : "Calculated at checkout"}
                  </span>
                </div>
              </div>
              <div className="flex justify-between py-5 text-base font-medium text-stone-900">
                <span>Total</span>
                <span>
                  ₹
                  {subtotal.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <Link
                to="/checkoutOrder"
                className="flex w-full items-center justify-center rounded-full bg-stone-900 px-5 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-800"
              >
                Continue to checkout
              </Link>
              <Link
                to="/shop/all"
                className="mt-4 block text-center text-sm text-stone-500 transition hover:text-emerald-800"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        }
      </div>
    </main>
  );
}

export default Cart;
