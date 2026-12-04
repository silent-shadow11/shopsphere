import { ArrowLeft, Package } from "@phosphor-icons/react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import api from "../../../lib/axios";
import { setAdminOrder } from "../../../redux/slice/AdminSilce";

function ViewAllOrder() {
  const orders = useSelector((state) => state.admin.adminorder) || [];

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-emerald-800"
        >
          <ArrowLeft
            aria-hidden="true"
            size={16}
          />
          Back to overview
        </Link>

        <header className="mt-6 flex flex-col justify-between gap-4 border-b border-stone-300 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
              STORE ACTIVITY
            </p>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">
              All orders
            </h1>
            <p className="mt-3 text-sm text-stone-600">
              Review every order containing products from your store.
            </p>
          </div>
          <p className="text-sm text-stone-500">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </p>
        </header>

        {orders.length === 0 ?
          <section className="mt-8 border border-stone-200 bg-white px-6 py-16 text-center sm:py-20">
            <Package
              aria-hidden="true"
              className="mx-auto text-emerald-800"
              size={28}
            />
            <h2 className="mt-4 text-xl font-medium text-stone-900">
              No orders yet
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              New customer orders will appear here.
            </p>
          </section>
        : <section
            className="mt-8 grid gap-4 lg:grid-cols-2"
            aria-label="All orders"
          >
            {orders.map((order, index) => {
              const items = order.items || [];
              const formattedDate =
                order.createdAt ?
                  new Date(order.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Date unavailable";
              const isPaid =
                order.paymentStatus?.toLowerCase() === "paid" ||
                order.paymentStatus?.toLowerCase() === "completed";

              return (
                <article
                  key={order._id}
                  className="flex flex-col justify-between border border-stone-200 bg-white p-5 sm:p-6"
                >
                  <div>
                    <p className="border-b border-stone-200 pb-3 text-sm font-semibold tracking-wide text-stone-900">
                      Order #{order._id ? order._id.slice(0, 8) : index + 1}
                    </p>

                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div className="grid grid-cols-[90px_1fr] gap-2">
                        <dt className="text-stone-500">Customer:</dt>
                        <dd className="font-medium text-stone-900">
                          {order.customer?.name || "Customer"}
                        </dd>
                      </div>

                      <div className="grid grid-cols-[90px_1fr] gap-2">
                        <dt className="pt-1 text-stone-500">Product:</dt>
                        <dd className="space-y-2 font-medium text-stone-900">
                          {items.length > 0 ?
                            items.map((item, itemIndex) => (
                              <div
                                key={`${item.product || item.name}-${itemIndex}`}
                                className="flex min-w-0 items-center gap-3"
                              >
                                {item.image ?
                                  <img
                                    src={item.image}
                                    alt={item.name || "Ordered product"}
                                    className="h-10 w-10 shrink-0 border border-stone-200 bg-stone-100 object-cover"
                                  />
                                : <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-stone-200 bg-stone-100 text-xs font-medium text-stone-500">
                                    {itemIndex + 1}
                                  </div>
                                }
                                <p className="min-w-0 truncate">
                                  {item.name || "Ordered product"}
                                </p>
                              </div>
                            ))
                          : <p>Order details</p>}
                        </dd>
                      </div>

                      <div className="grid grid-cols-[90px_1fr] gap-2 pt-1">
                        <dt className="text-stone-500">Items:</dt>
                        <dd className="text-stone-800">
                          {items.length}{" "}
                          {items.length === 1 ? "Product" : "Products"}
                        </dd>
                      </div>

                      <div className="grid grid-cols-[90px_1fr] gap-2">
                        <dt className="text-stone-500">Date:</dt>
                        <dd className="text-stone-800">{formattedDate}</dd>
                      </div>

                      <div className="grid grid-cols-[90px_1fr] gap-2 pt-1">
                        <dt className="text-stone-500">Total:</dt>
                        <dd className="font-semibold text-stone-900">
                          ₹
                          {Number(order.totalAmount || 0).toLocaleString(
                            "en-IN",
                          )}
                        </dd>
                      </div>

                      <div className="grid grid-cols-[90px_1fr] items-center gap-2 pt-1">
                        <dt className="text-stone-500">Payment:</dt>
                        <dd>
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              isPaid ?
                                "bg-emerald-50 text-emerald-800"
                              : "bg-amber-50 text-amber-800"
                            }`}
                          >
                            {order.paymentStatus || "Pending"}
                          </span>
                        </dd>
                      </div>

                      <div className="grid grid-cols-[90px_1fr] items-center gap-2">
                        <dt className="text-stone-500">Status:</dt>
                        <dd>
                          <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                            {order.orderStatus || "Ordered"}
                          </span>
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 flex justify-end border-t border-stone-200 pt-4">
                    <Link to={`/admin/orderDetails/${order._id}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-800 transition hover:border-emerald-800 hover:text-emerald-800"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </section>
        }
      </div>
    </main>
  );
}

export default ViewAllOrder;
