import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const isLogin = useSelector((state) => state.auth.login);
  const profile = useSelector((state) => state.auth.profile);
  const cart = useSelector((state) => state.auth.cart);

  const role = profile?.role || "user";
  const cartCount = cart?.items?.length || 0;

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop/all" },
    { name: "Categories", path: "/categories" },
    ...(isLogin
      ? [
          { name: "My Account", path: "/profile" },
          { name: "My Orders", path: "/myorder" },
        ]
      : []),
    ...(role === "admin" ? [{ name: "Admin", path: "/admin" }] : []),
    { name: "My Bag", path: "/bag", badge: cartCount },
  ];

  const isActivePath = (itemPath) => {
    if (itemPath === "/shop/all") return pathname.startsWith("/shop");
    return pathname === itemPath;
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="shrink-0 cursor-pointer rounded-full p-2 text-stone-700 transition hover:bg-stone-100 md:hidden"
      >
        <List size={24} aria-hidden="true" />
      </button>

      {/* Background Overlay */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden ${
          open ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        inert={!open}
        className={`fixed left-0 top-0 z-50 flex h-dvh w-72 max-w-[85vw] flex-col overflow-y-auto bg-[#F7F6F2] p-6 shadow-xl transition-transform duration-300 ease-in-out md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="text-xl font-semibold text-[#064E3B]"
          >
            ShopSphere
          </Link>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="cursor-pointer rounded-full p-1.5 text-stone-700 transition hover:bg-stone-200/70"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile links" className="mt-8 flex flex-1 flex-col gap-1 text-stone-700">
          {navItems.map((item) => {
            const active = isActivePath(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-stone-200 py-3.5 text-sm font-medium transition hover:text-[#064E3B] ${
                  active ? "text-[#064E3B]" : "text-stone-700"
                }`}
              >
                <span>{item.name}</span>
                {typeof item.badge === "number" && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#064E3B] px-1.5 text-xs text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 pt-2">
          {isLogin ? (
            <Link
              to="/signout"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
            >
              Sign out
            </Link>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-[#064E3B] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#022C22]"
            >
              Sign in
            </Link>
          )}
        </div>
      </aside>
    </>
  );
};

export default MobileMenu;
