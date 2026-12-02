function AdminOrderDetails() {
    


  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <a
          href="/admin/orders"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-emerald-800"
        >
          <span aria-hidden="true">←</span> Back to all orders
        </a>

        <header className="mt-6 flex flex-col justify-between gap-5 border-b border-stone-300 pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
                ORDER DETAILS
              </p>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                Ordered
              </span>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                Payment: Pending
              </span>
            </div>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">
              Order #6b0d0876
            </h1>
            <p className="mt-2 text-xs text-stone-500">
              Placed on 30 Nov 2026 · 2 Products
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 transition hover:border-emerald-800 hover:text-emerald-800"
            >
              Print invoice
            </button>
            <button
              type="button"
              className="rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-medium text-red-700 transition hover:border-red-300 hover:bg-red-100"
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
              <p className="text-xs text-stone-500">2 Products</p>
            </div>

            <div className="divide-y divide-stone-200">
              <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80"
                    alt="iPhone 17"
                    className="h-16 w-16 shrink-0 border border-stone-200 bg-stone-100 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-stone-900">
                      iPhone 17
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Unit price: ₹1,99,998
                    </p>
                    <p className="mt-0.5 text-xs text-stone-500">Qty: 1</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-stone-900 sm:text-right">
                  ₹1,99,998
                </p>
              </div>

              <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=300&q=80"
                    alt="Samsung Galaxy S25 Ultra"
                    className="h-16 w-16 shrink-0 border border-stone-200 bg-stone-100 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-stone-900">
                      Samsung Galaxy S25 Ultra
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Unit price: ₹1,99,998
                    </p>
                    <p className="mt-0.5 text-xs text-stone-500">Qty: 1</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-stone-900 sm:text-right">
                  ₹1,99,998
                </p>
              </div>
            </div>

            <dl className="mt-2 space-y-2.5 border-t border-stone-200 pt-5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-stone-500">Subtotal</dt>
                <dd className="text-stone-800">₹3,99,996</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-stone-500">Shipping</dt>
                <dd className="text-emerald-800">Free</dd>
              </div>
              <div className="flex items-center justify-between border-t border-stone-200 pt-3">
                <dt className="font-medium text-stone-900">Total</dt>
                <dd className="text-lg font-semibold text-stone-900">
                  ₹3,99,996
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
                  <dd className="font-medium text-stone-900">Ayan Pandit</dd>
                </div>
                <div className="grid grid-cols-[95px_1fr] gap-2">
                  <dt className="text-stone-500">Email:</dt>
                  <dd className="break-all text-stone-800">
                    ayan@example.com
                  </dd>
                </div>
                <div className="grid grid-cols-[95px_1fr] gap-2">
                  <dt className="text-stone-500">Phone:</dt>
                  <dd className="text-stone-800">+91 98765 43210</dd>
                </div>
                <div className="grid grid-cols-[95px_1fr] gap-2 pt-1">
                  <dt className="text-stone-500">Address:</dt>
                  <dd className="leading-6 text-stone-700">
                    24 Park Street, Salt Lake Sector V, Kolkata, West Bengal
                    700091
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
                    6b0d08764a91c30012ab45ef
                  </dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] gap-2">
                  <dt className="text-stone-500">Date:</dt>
                  <dd className="text-stone-800">30 Nov 2026</dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] gap-2">
                  <dt className="text-stone-500">Method:</dt>
                  <dd className="capitalize text-stone-800">Online</dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                  <dt className="text-stone-500">Payment:</dt>
                  <dd>
                    <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                      Pending
                    </span>
                  </dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                  <dt className="text-stone-500">Status:</dt>
                  <dd>
                    <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                      Ordered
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
                    defaultValue="Ordered"
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/10"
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
                  >
                    Save status
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}

export default AdminOrderDetails;
