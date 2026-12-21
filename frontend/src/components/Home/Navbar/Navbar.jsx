import { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import api from "../../../lib/axios";
import { setProduct } from "../../../redux/slice/ProductSilce";
import { SearchContext } from "../../../context/searchContext";

function Navbar() {
  const isLogin = useSelector((state) => state.auth.login);
  const profile = useSelector((state) => state.auth.profile);
  const cart = useSelector((state) => state.auth.cart);
  const { search, Setsearch } = useContext(SearchContext);
  const profileName = profile?.fullname || profile?.username || "My profile";
  const profileInitial = profileName.charAt(0).toUpperCase();
  const role = profile?.role || "user";
  const navigate = useNavigate();
  console.log(profile?.avater);

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!search?.trim()) return;
    navigate(
      `/shop/all?searchName=${encodeURIComponent(search?.trim())}?page=1`,
    );
  };

  useEffect(() => {
    if (search == null) navigate("/");
    else if (search == "") navigate("/shop/all");
    else navigate(`/shop/all?searchName=${encodeURIComponent(search?.trim())}`);
  }, [search]);

  return (
    <header className="w-full border-b border-stone-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight text-stone-900"
        >
          <img
            src="/social.png"
            alt="shopsphere logo"
            className="flex h-8 w-8 items-center justify-center"
          />
          ShopSphere
        </Link>
        <div className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
          <Link
            to="/shop/all"
            className="transition hover:text-[#064E3B]"
          >
            Shop
          </Link>
          <Link
            to="/categories"
            className="transition hover:text-[#064E3B]"
          >
            Categories
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <form
            role="search"
            onSubmit={handleSearch}
            className="hidden items-center gap-2 rounded-full border border-[#E7E5E4] bg-[#F7F6F2] py-1 pl-4 pr-1 transition focus-within:border-[#064E3B] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#064E3B]/15 sm:flex sm:w-52 md:w-48 lg:w-64"
          >
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search products..."
              className="w-full min-w-0 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none"
              value={search}
              onChange={(event) => Setsearch(event.target.value)}
            />
            <button
              type="submit"
              aria-label="Search"
              className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#064E3B] text-white transition hover:bg-[#022C22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B]/40"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-3.5 w-3.5"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.8"
                />
                <path
                  d="m16 16 4.2 4.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </form>
          {!isLogin ?
            <Link
              to="/login"
              className="hidden text-sm font-medium text-stone-700 transition hover:text-[#064E3B] sm:inline"
            >
              Account
            </Link>
          : <Link
              to="/profile"
              className="hidden rounded-full border border-[#E7E5E4] bg-[#F7F6F2] p-1.5 transition hover:border-[#064E3B]/30 hover:bg-white sm:inline-flex"
              aria-label={`Open ${profileName} profile`}
            >
              {profile?.avater ?
                <img
                  src={profile?.avater}
                  alt=""
                  className="size-7 rounded-full object-cover"
                />
              : <img
                  src="public/default_avatar.jpg"
                  alt=""
                  className="size-7 rounded-full object-cover"
                />
              }
            </Link>
          }
          {isLogin && (
            <Link
              to="/signout"
              className="hidden rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 sm:inline-flex"
            >
              Sign out
            </Link>
          )}
          {role === "admin" && (
            <Link
              to="/admin"
              className="hidden rounded-full border border-[#064E3B] px-4 py-2 text-sm font-medium text-[#064E3B] transition hover:bg-[#064E3B] hover:text-white sm:inline-flex"
            >
              Admin
            </Link>
          )}
          {isLogin && (
            <Link
              to="/myorder"
              className="hidden items-center gap-2 rounded-full border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-[#064E3B] hover:text-[#064E3B] sm:inline-flex"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  d="M5 8h14l-1 12H6L5 8Z"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 9V6a3 3 0 0 1 6 0v3"
                  strokeLinecap="round"
                />
              </svg>
              Orders
            </Link>
          )}
          <Link
            to="/bag"
            className="inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#022C22]"
          >
            Bag{" "}
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/20 px-1 text-xs">
              {cart?.items?.length || 0}
            </span>
          </Link>
          <button
            aria-label="Open menu"
            className="rounded-full p-2 text-stone-700 transition hover:bg-stone-100 md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
