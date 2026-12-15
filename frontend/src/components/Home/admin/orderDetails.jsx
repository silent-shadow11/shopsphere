import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../../lib/axios";
import { useDispatch, useSelector } from "react-redux";
import { setAdminSingleOrder } from "../../../redux/slice/AdminSilce";
import { toast } from "react-toastify";
import { useReactToPrint } from "react-to-print";

function AdminOrderDetails() {
  const dispatch = useDispatch();
  const { orderId } = useParams();
  const [status, setStatus] = useState("");

  useEffect(() => {
    const fetchOrderByid = async () => {
      try {
        const response = await api.get(`order/getOrder/${orderId}`);
        dispatch(setAdminSingleOrder(response?.data?.data));
        console.log("Orderdetails", response?.data?.data);
        setStatus(response?.data?.data?.orderStatus);
      } catch (error) {
        dispatch(setAdminSingleOrder([]));
        console.error(error);
      }
    };
    fetchOrderByid();
  }, []);

  const orderDetails = useSelector((state) => state.admin.singleorder);
  const date = new Date(orderDetails.createdAt);

  const formattedDate = date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const UpdateSta = async (newstatus) => {
    try {
      const response = await api.post("/admin/UpdateOrderAdmin", {
        orderId: orderDetails?._id,
        status: newstatus,
      });
      dispatch(setAdminSingleOrder(response?.data?.data));
      toast.success("Order Update Successfully..");
    } catch (error) {
      // dispatch(setAdminSingleOrder([]));
      toast.error("Order Update Failed...");
    }
  };

  const invoiceRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: invoiceRef,
    documentTitle: `Invoice-${orderDetails?._id || "order"}`,
  });

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Link
          to={"/admin"}
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-emerald-800"
        >
          <span aria-hidden="true">←</span> Back to all orders
        </Link>

        <header className="mt-6 flex flex-col justify-between gap-5 border-b border-stone-300 pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
                ORDER DETAILS
              </p>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                {status}
              </span>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                Payment: {orderDetails?.paymentStatus}
              </span>
            </div>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">
              Order #{orderDetails?._id}
            </h1>
            <p className="mt-2 text-xs text-stone-500">
              Placed on {formattedDate}· {orderDetails?.items?.length} Products
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 transition hover:border-emerald-800 hover:text-emerald-800"
              onClick={handlePrint}
            >
              Print invoice
            </button>
            <button
              type="button"
              className="rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-medium text-red-700 transition hover:border-red-300 hover:bg-red-100"
              onClick={() => {
                setStatus("Cancelled");
                UpdateStatus("Cancelled");
              }}
            >
              Cancel order
            </button>
          </div>
        </header>

        <section
          aria-label="Order information"
          className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]"
        >
          <article className="border border-stone-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h2 className="text-sm font-semibold tracking-wide text-stone-900">
                Ordered items
              </h2>
              <p className="text-xs text-stone-500">
                {orderDetails?.items?.length} Products
              </p>
            </div>
            {/* Order Items */}
            <div className="divide-y divide-stone-200">
              {orderDetails?.items?.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <img
                      src={item?.image}
                      alt={item?.name}
                      className="h-16 w-16 shrink-0 border border-stone-200 bg-stone-100 object-cover"
                    />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-stone-900">
                        {item?.name}
                      </p>

                      <p className="mt-1 text-xs text-stone-500">
                        Unit price: ₹{item.price.toLocaleString("en-IN")}
                      </p>

                      <p className="mt-0.5 text-xs text-stone-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-stone-900 sm:text-right">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <dl className="mt-2 space-y-2.5 border-t border-stone-200 pt-5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-stone-500">Subtotal</dt>
                <dd className="text-stone-800">
                  ₹{orderDetails?.totalAmount?.toLocaleString("en-IN")}
                </dd>
              </div>

              <div className="flex items-center justify-between">
                <dt className="text-stone-500">Shipping</dt>
                <dd className="text-emerald-800">Free</dd>
              </div>

              <div className="flex items-center justify-between border-t border-stone-200 pt-3">
                <dt className="font-medium text-stone-900">Total</dt>
                <dd className="text-lg font-semibold text-stone-900">
                  ₹{orderDetails?.totalAmount?.toLocaleString("en-IN")}
                </dd>
              </div>
            </dl>
          </article>

          <div className="space-y-6">
            <article className="border border-stone-200 bg-white p-5 sm:p-6">
              <h2 className="border-b border-stone-200 pb-3 text-sm font-semibold tracking-wide text-stone-900">
                Customer details
              </h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="grid grid-cols-[95px_1fr] gap-2">
                  <dt className="text-stone-500">Customer:</dt>
                  <dd className="font-medium text-stone-900">
                    {orderDetails?.customer?.name}
                  </dd>
                </div>
                <div className="grid grid-cols-[95px_1fr] gap-2">
                  <dt className="text-stone-500">Email:</dt>
                  <dd className="break-all text-stone-800">
                    {orderDetails?.customer?.email}
                  </dd>
                </div>
                <div className="grid grid-cols-[95px_1fr] gap-2">
                  <dt className="text-stone-500">Phone:</dt>
                  <dd className="text-stone-800">
                    {orderDetails?.customer?.phone}
                  </dd>
                </div>
                <div className="grid grid-cols-[95px_1fr] gap-2 pt-1">
                  <dt className="text-stone-500">Address:</dt>
                  <dd className="leading-6 text-stone-700">
                    {orderDetails?.shippingAddress}
                  </dd>
                </div>
              </dl>
            </article>

            <article className="border border-stone-200 bg-white p-5 sm:p-6">
              <h2 className="border-b border-stone-200 pb-3 text-sm font-semibold tracking-wide text-stone-900">
                Payment &amp; fulfillment
              </h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="grid grid-cols-[110px_1fr] gap-2">
                  <dt className="text-stone-500">Order ID:</dt>
                  <dd className="break-all font-medium text-stone-900">
                    {orderDetails?._id}
                  </dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] gap-2">
                  <dt className="text-stone-500">Date:</dt>
                  <dd className="text-stone-800">{formattedDate}</dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] gap-2">
                  <dt className="text-stone-500">Method:</dt>
                  <dd className="capitalize text-stone-800">
                    {orderDetails?.paymentMethod}
                  </dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                  <dt className="text-stone-500">Payment:</dt>
                  <dd>
                    <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                      {orderDetails?.paymentStatus}
                    </span>
                  </dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                  <dt className="text-stone-500">Status:</dt>
                  <dd>
                    <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                      {status}
                    </span>
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-stone-200 pt-4">
                <label
                  htmlFor="order-status"
                  className="block text-xs font-semibold tracking-[0.14em] text-stone-500"
                >
                  UPDATE STATUS
                </label>
                <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
                  <select
                    id="order-status"
                    value={status}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/10"
                    onChange={(event) => setStatus(event.target.value)}
                  >
                    <option value="Ordered">Ordered</option>
                    <option value="Packed">Packed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  <button
                    type="button"
                    className="shrink-0 rounded-full bg-stone-900 px-5 py-2 text-xs font-medium text-white transition hover:bg-emerald-800"
                    onClick={() => UpdateStatus(status)}
                  >
                    Save status
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>

      {/* Printable Invoice */}
      <div className="hidden">
        <div
          ref={invoiceRef}
          className="bg-white p-8 text-stone-900"
        >
          <div className="flex items-start justify-between border-b border-stone-300 pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
                INVOICE
              </p>
              <h1 className="mt-1 text-2xl font-semibold">
                Order #{orderDetails?._id}
              </h1>
              <p className="mt-1 text-xs text-stone-500">
                Date: {formattedDate}
              </p>
            </div>
            <div className="space-y-1 text-right text-xs text-stone-600">
              <p>Payment: {orderDetails?.paymentStatus}</p>
              <p className="capitalize">
                Method: {orderDetails?.paymentMethod}
              </p>
              <p>Status: {status}</p>
            </div>
          </div>

          <div className="mt-6 border-b border-stone-200 pb-5 text-sm">
            <p className="text-xs font-semibold tracking-wider text-stone-500">
              BILL TO / SHIP TO
            </p>
            <p className="mt-1 font-medium">{orderDetails?.customer?.name}</p>
            <p className="text-stone-600">{orderDetails?.customer?.email}</p>
            <p className="text-stone-600">{orderDetails?.customer?.phone}</p>
            <p className="mt-1 text-stone-700">
              {orderDetails?.shippingAddress}
            </p>
          </div>

          <table className="mt-6 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-stone-300 text-left text-xs uppercase text-stone-500">
                <th className="py-2">Item</th>
                <th className="py-2 text-right">Price</th>
                <th className="py-2 text-right">Qty</th>
                <th className="py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {orderDetails?.items?.map((item) => (
                <tr key={item._id}>
                  <td className="py-3 font-medium">{item?.name}</td>
                  <td className="py-3 text-right">
                    ₹{(item?.price ?? 0).toLocaleString("en-IN")}
                  </td>
                  <td className="py-3 text-right">{item?.quantity ?? 0}</td>
                  <td className="py-3 text-right font-semibold">
                    ₹
                    {(
                      (item?.price ?? 0) * (item?.quantity ?? 0)
                    ).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 ml-auto w-64 space-y-2 border-t border-stone-300 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-stone-500">Subtotal</span>
              <span>₹{orderDetails?.totalAmount?.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Shipping</span>
              <span className="text-emerald-800">Free</span>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-semibold">
              <span>Total</span>
              <span>₹{orderDetails?.totalAmount?.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AdminOrderDetails;
