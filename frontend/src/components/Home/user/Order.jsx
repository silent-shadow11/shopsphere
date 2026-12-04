import { ArrowUpRight } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../../../lib/axios";
import { setOrder } from "../../../redux/slice/AuthSilce";
import { toast } from "react-toastify";
import { data, Link } from "react-router-dom";

function Order() {
  const orders = useSelector((state) => state.auth.order);
  const [orderToCancel, setOrderToCancel] = useState(null);
  console.log(orders);
  const dispatch = useDispatch();
  const CancelOrder = async (orderId) => {
    try {
      const response = await api.delete(`order/cancelorder/${orderId}`, {
        data: { status: "Cancelled" },
      });
      console.log(response.data.data);
      dispatch(setOrder(orders.filter((order) => order._id !== orderId)));
      toast.warning("Order cancelled ");
      setOrderToCancel(null);
    } catch (error) {
      console.log(error);
      toast.error("Order cancelled failed..");
    }
  };

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await api.get("/users/getmyorder");
        console.log(response?.data?.data);

        dispatch(setOrder(response?.data?.data || []));
        console.log(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchOrder();
  }, [orderToCancel]);

  return (
    <main
      id="orders"
      className="min-h-[55vh] bg-[#f7f6f2] px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col justify-between gap-5 border-b border-stone-300 pb-6 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
              YOUR SHOPSPHERE
            </p>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">
              Order{" "}
              <span className="font-serif italic text-emerald-800">
                history.
              </span>
            </h1>
            <p className="mt-3 text-sm text-stone-500">
              Keep track of the good things heading your way.
            </p>
          </div>
          <Link
            to={"/shop/all"}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            Continue shopping{" "}
            <ArrowUpRight
              aria-hidden="true"
              size={16}
            />
          </Link>
        </header>

        {orders.length === 0 ?
          <section className="border border-stone-200 bg-white px-6 py-16 text-center sm:py-20">
            <span
              aria-hidden="true"
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 font-serif text-2xl italic text-emerald-800"
            >
              S
            </span>
            <h2 className="mt-5 text-xl font-medium text-stone-900">
              No orders just yet
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-stone-500">
              Once you place an order, its status and details will show up here.
            </p>
            <Link
              to="/shop/all"
              className="mt-6 inline-flex rounded-full border border-stone-300 px-5 py-3 text-sm font-medium text-stone-800 transition hover:border-stone-900 hover:bg-stone-900 hover:text-white"
            >
              Explore the collection
            </Link>
          </section>
        : <div className="space-y-4">
            {orders.map((order, index) => (
              <Link to={`/orderDetails/${order._id}`}>
                <article
                  key={order._id}
                  className="border border-stone-200 bg-white p-5 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-5 sm:flex-row sm:items-center">
                    <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:gap-10">
                      <div>
                        <p className="text-xs text-stone-500">Order</p>
                        <p className="mt-1 text-sm font-medium text-stone-900">
                          {index + 1}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-stone-500">Placed</p>
                        <p className="mt-1 text-sm font-medium text-stone-900">
                          {new Date(order.createdAt).toLocaleDateString(
                            "en-IN",
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-stone-500">Quantity</p>
                        <p className="mt-1 text-sm font-medium text-stone-900">
                          {order?.items?.reduce(
                            (prev, curr) => prev + curr.quantity,
                            0,
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-stone-500">Total</p>
                        <p className="mt-1 text-sm font-medium text-stone-900">
                          {order.totalAmount}
                        </p>
                      </div>
                    </div>
                    <span className="w-fit rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
                      {order.orderStatus}
                    </span>
                  </div>
                  <div className="flex flex-col justify-between gap-3 pt-5 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <Link to={`/productDetails/${order.items?.[0].product}`}>
                        <img
                          src={order.items?.[0]?.image}
                          alt={order.items?.[0]?.name || "Ordered product"}
                          className="h-14 w-14 border border-stone-200 bg-stone-100 object-cover"
                        />
                      </Link>
                      <p className="text-sm text-stone-600">
                        {order.itemSummary}
                      </p>
                    </div>
                    {order.href && (
                      <a
                        href={order.href}
                        className="inline-flex items-center gap-1 text-sm font-medium text-emerald-800 transition hover:text-emerald-950"
                      >
                        View order{" "}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                        />
                      </a>
                    )}
                    {order.orderStatus != "Cancelled" &&
                      order.orderStatus != "Delivered" && (
                        <button
                          type="button"
                          className="inline-flex w-fit items-center justify-center rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                          onClick={() => setOrderToCancel(order._id)}
                        >
                          Cancel order
                        </button>
                      )}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        }
      </div>
      {orderToCancel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-order-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/40 px-5"
        >
          <div className="w-full max-w-md border border-stone-200 bg-white p-6 shadow-xl sm:p-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-red-700">
              CANCEL ORDER
            </p>
            <h2
              id="cancel-order-title"
              className="mt-3 text-2xl font-medium text-stone-900"
            >
              Cancel this order?
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              This action cannot be undone.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setOrderToCancel(null)}
                className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-700 transition hover:border-stone-900 hover:text-stone-900"
              >
                Keep order
              </button>
              <button
                type="button"
                onClick={() => CancelOrder(orderToCancel)}
                className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
              >
                Yes, cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Order;
