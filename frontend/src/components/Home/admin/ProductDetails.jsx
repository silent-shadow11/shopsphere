import { Link } from "react-router-dom";

function AdminProductDetails() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Link to={"/"}
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-emerald-800"
        >
          <span aria-hidden="true">←</span> Back to all products
        </Link>

        <header className="mt-6 flex flex-col justify-between gap-5 border-b border-stone-300 pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
                PRODUCT DETAILS
              </p>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                Active
              </span>
            </div>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">
              iPhone 17
            </h1>
            <p className="mt-2 text-xs text-stone-500">SKU · APL-IP17-256</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 transition hover:border-emerald-800 hover:text-emerald-800"
            >
              Edit product
            </button>
            <button
              type="button"
              className="rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-medium text-red-700 transition hover:border-red-300 hover:bg-red-100"
            >
              Delete product
            </button>
          </div>
        </header>

        <section
          aria-label="Product overview"
          className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
        >
          <article className="border border-stone-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h2 className="text-sm font-semibold tracking-wide text-stone-900">
                Product gallery
              </h2>
              <button
                type="button"
                className="rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-emerald-800 hover:text-emerald-800"
              >
                + Add image
              </button>
            </div>

            <div className="mt-5 aspect-[4/3] overflow-hidden border border-stone-200 bg-stone-100">
              <img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
                alt="iPhone 17 primary view"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              <div className="relative aspect-square overflow-hidden border-2 border-emerald-800 bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80"
                  alt="Thumbnail 1"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden border border-stone-200 bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=300&q=80"
                  alt="Thumbnail 2"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Remove image"
                  className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-xs text-stone-700 shadow-sm hover:bg-red-600 hover:text-white"
                >
                  ×
                </button>
              </div>
              <div className="relative aspect-square overflow-hidden border border-stone-200 bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80"
                  alt="Thumbnail 3"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Remove image"
                  className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-xs text-stone-700 shadow-sm hover:bg-red-600 hover:text-white"
                >
                  ×
                </button>
              </div>
              <button
                type="button"
                className="flex aspect-square items-center justify-center border border-dashed border-stone-300 bg-stone-50 text-xs font-medium text-stone-500 transition hover:border-emerald-800 hover:text-emerald-800"
              >
                + Upload
              </button>
            </div>
          </article>

          <article className="flex flex-col justify-between border border-stone-200 bg-white p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-200 pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-stone-500">
                    SELLING PRICE
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-3">
                    <p className="text-3xl font-semibold text-stone-900">
                      ₹79,999
                    </p>
                    <p className="text-base text-stone-400 line-through">
                      ₹84,999
                    </p>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                      6% off
                    </span>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                  24 in stock
                </span>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-stone-500">Category:</dt>
                  <dd className="font-medium text-stone-900">Smartphones</dd>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-stone-500">Brand:</dt>
                  <dd className="font-medium text-stone-900">Apple</dd>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-stone-500">Regular price:</dt>
                  <dd className="text-stone-800">₹84,999</dd>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-stone-500">Discount price:</dt>
                  <dd className="text-stone-800">₹79,999</dd>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-stone-500">Inventory:</dt>
                  <dd className="font-medium text-emerald-800">24 units</dd>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-stone-500">Rating:</dt>
                  <dd className="text-stone-800">4.8 / 5 (32 reviews)</dd>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-stone-500">Created on:</dt>
                  <dd className="text-stone-800">30 Nov 2026</dd>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-stone-500">Last updated:</dt>
                  <dd className="text-stone-800">02 Dec 2026</dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-stone-200 pt-5">
                <h2 className="text-xs font-semibold tracking-[0.16em] text-stone-500">
                  DESCRIPTION
                </h2>
                <p className="mt-2.5 text-sm leading-6 text-stone-600">
                  6.3-inch Super Retina XDR display with ProMotion, 256GB
                  storage, aerospace-grade aluminum design, and all-day battery
                  life built for everyday performance.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-stone-200 pt-5">
              <button
                type="button"
                className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-800 transition hover:border-emerald-800 hover:text-emerald-800"
              >
                Update price
              </button>
              <button
                type="button"
                className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-800 transition hover:border-emerald-800 hover:text-emerald-800"
              >
                Update discount
              </button>
              <button
                type="button"
                className="rounded-full bg-stone-900 px-5 py-2 text-xs font-medium text-white transition hover:bg-emerald-800"
              >
                Update stock
              </button>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}

export default AdminProductDetails;
