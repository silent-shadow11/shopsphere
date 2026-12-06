import { ArrowUpRight, Sparkle } from "@phosphor-icons/react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import api from "../../../lib/axios";
import {
  setAdminOrder,
  setAdminProduct,
} from "../../../redux/slice/AdminSilce";
import { setLoading } from "../../../redux/slice/AuthSilce";

const adminLinks = [
  {
    title: "Manage products",
    description: "Add new items, update details, and organize categories.",
    href: "/admin/AllProduct",
    action: "View products",
  },
  {
    title: "Review orders",
    description: "Track recent purchases and update fulfillment status.",
    href: "/admin/orders",
    action: "View orders",
  },
  {
    title: "Customer accounts",
    description: "Review account details and support customer requests.",
    href: "#admin-customers",
    action: "View customers",
  },
];

function AdminHome() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(setLoading(true))
    const fetchProduct = async () => {
      try {
        const response = await api.get("/admin/getAllproductAdmin");
        // console.log(response?.data?.data);
        dispatch(setAdminProduct(response?.data?.data || []));
      } catch (error) {
        console.error(error);
      }
    };
    const fetchOrder = async () => {
      try {
        const response = await api.get("/admin/getAllorderAdmin");
        // console.log(response?.data?.data);
        dispatch(setAdminOrder(response?.data?.data || []));
      } catch (error) {
        console.error(error);
      }
    };


    fetchOrder();
    fetchProduct();
    dispatch(setLoading(false))
  }, []);
  const AdminProduct = useSelector((state) => state.admin.adminproduct);
  const AdminOrder = useSelector((state) => state.admin.adminorder);
  // console.log(AdminOrder);
  // console.log(typeof AdminOrder?.[0].items);

  const Totalsales = AdminOrder?.filter(
    (order) => order.orderStatus == "paid",
  ).reduce((total, order) => (total += order.totalAmount), 0);

  const Totalcustomer = new Set(AdminOrder?.map((order) => order.user)).size;

  const overviewCards = [
    { label: "Total sales", value: Totalsales, note: "Sales summary" },
    {
      label: "Orders",
      value: AdminOrder?.length || 0,
      note: "Orders to review",
    },
    {
      label: "Products",
      value: AdminProduct?.length || 0,
      note: "Items in your store",
    },
    { label: "Customers", value: Totalcustomer, note: "Customer accounts" },
  ];
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col justify-between gap-6 border-b border-stone-300 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-emerald-800">
              SHOPSPHERE ADMIN
            </p>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">
              Store{" "}
              <span className="font-serif italic text-emerald-800">
                overview.
              </span>
            </h1>
            <p className="mt-3 text-sm text-stone-600">
              Manage your store and review its latest activity.
            </p>
          </div>
          <Link
            to="/addToProduct"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            Add a product{" "}
            <ArrowUpRight
              aria-hidden="true"
              size={16}
            />
          </Link>
        </header>

        <section
          aria-label="Store statistics"
          className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {overviewCards.map((card) => (
            <article
              key={card.label}
              className="border border-stone-200 bg-white p-5 sm:p-6"
            >
              <p className="text-sm text-stone-500">{card.label}</p>
              <p className="mt-5 text-3xl font-medium tracking-tight text-stone-900">
                {card.value}
              </p>
              <p className="mt-2 text-xs text-stone-400">{card.note}</p>
            </article>
          ))}
        </section>

        <section
          className="border border-stone-200 bg-white p-6 sm:p-8"
          aria-labelledby="activity-heading"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
                STORE ACTIVITY
              </p>
              <h2
                id="activity-heading"
                className="mt-2 text-2xl font-medium tracking-tight text-stone-900"
              >
                Recent orders
              </h2>
            </div>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1 text-sm font-medium text-stone-700 transition hover:text-emerald-800"
            >
              View all orders{" "}
              <ArrowUpRight
                aria-hidden="true"
                size={15}
              />
            </Link>
          </div>
          <div className="mt-6 border-t border-stone-200 py-6">
            {AdminOrder?.length === 0 ?
              <div className="flex min-h-40 flex-col items-center justify-center py-8 text-center">
                <Sparkle
                  aria-hidden="true"
                  className="text-emerald-800"
                  size={24}
                />
                <p className="mt-3 text-sm font-medium text-stone-800">
                  Your recent orders will appear here.
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  Connect the orders data source to see store activity.
                </p>
              </div>
            : <div className="grid gap-4 lg:grid-cols-2">
                {AdminOrder?.slice(0, 2).map((order, index) => {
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
                      className="flex flex-col justify-between border border-stone-200 bg-stone-50/40 p-5 sm:p-6"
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
                                    <div className="min-w-0">
                                      <p className="truncate">
                                        {item.name || "Ordered product"}
                                      </p>
                                      <p className="text-xs font-normal text-stone-500">
                                        Qty: {item.quantity || 1}
                                      </p>
                                    </div>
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
                        <Link
                          to={`/admin/orderDetails/${order._id}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-800 transition hover:border-emerald-800 hover:text-emerald-800"
                        >
                          View Details
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            }
          </div>
        </section>

        <section
          className="mt-10"
          aria-labelledby="management-heading"
        >
          <div className="mb-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
              QUICK ACCESS
            </p>
            <h2
              id="management-heading"
              className="mt-2 text-2xl font-medium tracking-tight text-stone-900"
            >
              Manage your store
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {adminLinks.map((link) => (
              <Link
                to={link.href}
                key={link.title}
                className="group border border-stone-200 bg-white p-5 transition-colors duration-300 hover:border-emerald-900/30 hover:bg-emerald-50/40 sm:p-6"
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-700 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:border-emerald-800 group-hover:text-emerald-800"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={18} />
                </span>
                <h3 className="mt-6 text-lg font-medium text-stone-900">
                  {link.title}
                </h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-stone-500">
                  {link.description}
                </p>
                <p className="mt-5 text-sm font-medium text-emerald-800">
                  {link.action}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default AdminHome;
