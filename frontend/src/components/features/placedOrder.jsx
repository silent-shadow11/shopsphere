import { CheckCircle, LockKey, Truck } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import api from "../../lib/axios";
import { addOrder, setCart, setOrder } from "../../redux/slice/AuthSilce";
import { toast } from "react-toastify";

const formatPrice = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const inputClassName =
  "mt-2 w-full border border-stone-300 px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-800 user-invalid:border-red-500 user-invalid:focus:border-red-500";

function Order() {
  const cart = useSelector((state) => state.auth.cart);
  const profile = useSelector((state) => state.auth.profile);
  const [email, setEmail] = useState(profile?.email || "");
  const [fullname, setFullname] = useState(profile?.fullname);
  const [phoneNumber, setPhoneNumber] = useState();
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState();
  const [city, setCity] = useState("");
  const dispatch = useDispatch();
  const items = cart?.items || [];
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 75;
  const total = subtotal + shipping;

  const PlacedOrder = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/order/createorder", {
        name: fullname,
        email,
        phone: phoneNumber,
        shippingAddress: `${address}, ${city} - ${pincode}`,
        paymentMethod: "ofline",
        paymentStatus: "pending",
      });
      toast.success("Order placed sucessfully...");
      console.log(response?.data?.data);
      dispatch(addOrder(response?.data?.data?.order || []));
      dispatch(setCart([]));
    } catch (error) {
      toast.error("Order Failed..");
    }
  };

  if (!items.length) {
    return (
      <main className="min-h-[60vh] bg-[#f7f6f2] px-5 py-12 sm:px-8 sm:py-16">
        <section className="mx-auto max-w-xl border border-stone-200 bg-white px-6 py-16 text-center">
          <CheckCircle
            aria-hidden="true"
            size={44}
            className="mx-auto text-emerald-800"
          />
          <h1 className="mt-5 text-3xl font-medium tracking-tight text-stone-900">
            Your bag is empty.
          </h1>
          <p className="mt-3 text-sm leading-6 text-stone-500">
            Add something you love before continuing to checkout.
          </p>
          <Link
            to="/shop/all"
            className="mt-7 inline-flex rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            Explore the shop
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-10 text-stone-900 sm:px-8 sm:py-16">
      <section className="mx-auto max-w-6xl">
        <Link
          to="/bag"
          className="text-sm font-medium text-emerald-800 underline underline-offset-4 transition hover:text-emerald-950"
        >
          ← Back to bag
        </Link>
        <div className="mt-5 border-b border-stone-300 pb-7">
          <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
            SECURE CHECKOUT
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
            Almost{" "}
            <span className="font-serif italic text-emerald-800">there.</span>
          </h1>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <form
            id="checkout-form"
            className="space-y-7"
            onSubmit={PlacedOrder}
          >
            <section className="border border-stone-200 bg-white p-5 sm:p-7">
              <h2 className="text-xl font-medium">Contact details</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-stone-700 sm:col-span-2">
                  Email address
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className={inputClassName}
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <label className="text-sm font-medium text-stone-700 sm:col-span-2">
                  Full name
                  <input
                    type="text"
                    placeholder="Full name"
                    className={inputClassName}
                    required
                    value={fullname}
                    onChange={(event) => setFullname(event.target.value)}
                  />
                </label>
                <label className="text-sm font-medium text-stone-700 sm:col-span-2">
                  Phone number
                  <input
                    type="tel"
                    inputMode="tel"
                    placeholder="Phone number"
                    className={inputClassName}
                    required
                    value={phoneNumber}
                    onChange={(event) => setPhoneNumber(event.target.value)}
                  />
                </label>
              </div>
            </section>

            <section className="border border-stone-200 bg-white p-5 sm:p-7">
              <h2 className="text-xl font-medium">Delivery address</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-stone-700 sm:col-span-2">
                  Address
                  <input
                    type="text"
                    placeholder="House number and street"
                    className={inputClassName}
                    required
                    onChange={(event) => setAddress(event.target.value)}
                  />
                </label>
                <label className="text-sm font-medium text-stone-700">
                  City
                  <input
                    type="text"
                    placeholder="City"
                    className={inputClassName}
                    required
                    onChange={(event) => setCity(event.target.value)}
                  />
                </label>
                <label className="text-sm font-medium text-stone-700">
                  PIN code
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="000000"
                    className={inputClassName}
                    onChange={(event) => setPincode(event.target.value)}
                    required
                  />
                </label>
              </div>
            </section>

            <section className="border border-stone-200 bg-white p-5 sm:p-7">
              <h2 className="text-xl font-medium">Payment</h2>
              <label className="mt-5 flex cursor-pointer items-center gap-3 border border-emerald-800 bg-emerald-50 px-4 py-4 text-sm font-medium text-emerald-950">
                <input
                  type="radio"
                  name="payment"
                  defaultChecked
                  required
                  className="accent-emerald-800"
                />
                Cash on delivery
              </label>
            </section>
          </form>

          <aside className="h-fit border border-stone-200 bg-white p-5 sm:p-6 lg:sticky lg:top-6">
            <h2 className="text-xl font-medium">Order summary</h2>
            <div className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-3 py-4"
                >
                  <img
                    src={item.product?.images?.[0]?.url}
                    alt={item.product?.name || "Product"}
                    className="h-16 w-14 bg-stone-100 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {item.product?.name}
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-medium">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <div className="space-y-3 py-5 text-sm text-stone-600">
              <p className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </p>
              <p className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping ? formatPrice(shipping) : "Free"}</span>
              </p>
            </div>
            <div className="flex justify-between border-t border-stone-200 py-5 text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full rounded-full bg-stone-900 px-5 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              Place order · {formatPrice(total)}
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-stone-500">
              <LockKey
                aria-hidden="true"
                size={14}
              />{" "}
              Your checkout information is secure.
            </p>
            <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-stone-500">
              <Truck
                aria-hidden="true"
                size={14}
              />{" "}
              Delivery details are confirmed after placing the order.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Order;
