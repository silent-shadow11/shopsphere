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
            className="mt-8 space-y-4"
            aria-label="All orders"
          >
            {orders.map((order, index) => {
              const items = order.items || [];

              return (
                <article
                  key={order._id}
                  className="border border-stone-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-5 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.16em] text-emerald-800">
                        ORDER #{index + 1}
                      </p>
                      <p className="mt-2 break-all text-sm font-medium text-stone-900">
                        {order._id}
                      </p>
                      <p className="mt-1 text-xs text-stone-500">
                        {order.createdAt ?
                          new Date(order.createdAt).toLocaleDateString("en-IN")
                        : "Date unavailable"}
                      </p>
                    </div>
                    <span className="w-fit rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
                      {order.orderStatus || "Ordered"}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    {items.length > 0 ?
                      <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2">
                        {items.map((item, itemIndex) => (
                          <div
                            key={`${item.product || item.name}-${itemIndex}`}
                            className="flex min-w-0 items-center gap-3"
                          >
                            {item.image ?
                              <img
                                src={item.image}
                                alt={item.name || "Ordered product"}
                                className="h-16 w-16 shrink-0 border border-stone-200 bg-stone-100 object-cover"
                              />
                            : <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-stone-200 bg-stone-100 text-stone-500">
                                <Package
                                  aria-hidden="true"
                                  size={22}
                                />
                              </div>
                            }
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-stone-900">
                                {item.name || "Ordered product"}
                              </p>
                              <p className="mt-1 text-sm text-stone-500">
                                Quantity: {item.quantity || 1}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    : <p className="text-sm text-stone-500">
                        No item details available.
                      </p>
                    }
                    <div className="sm:text-right">
                      <p className="text-xs text-stone-500">Total value</p>
                      <p className="mt-1 text-lg font-medium text-stone-900">
                        ₹
                        {Number(order.totalAmount || 0).toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs text-stone-500">
                        Payment: {order.paymentStatus || "Pending"}
                      </p>
                    </div>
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
