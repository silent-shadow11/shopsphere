import { useEffect, useState } from "react";
import api from "../../../lib/axios";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import {
  setAdmin,
  setCart,
  setLogin,
  setProfile,
} from "../../../redux/slice/AuthSilce";
import Spinner from "../../loaders/spinner";
import { Link, useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import GoogleLoginButton from "../Google/googleLogin";
import { setCartLoading } from "../../../redux/slice/LoadingSilce";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setLoading(true);
      const response = await api.post("/users/login", { email, password });
      dispatch(setProfile(response?.data?.data));
      if (response?.data?.data?.role == "admin") dispatch(setAdmin(true));
      dispatch(setLogin(true));
      toast.success("Login sucessfully..");
      dispatch(setCartLoading(true));
      try {
        const response = await api.get("/cart/getcart");
        // console.log(response?.data?.data);

        dispatch(setCart(response?.data?.data || []));
        // console.log(response);
      } catch (error) {
        console.error(error);
      } finally {
        dispatch(setCartLoading(false));
      }
      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "something went wrong!!",
      );
    } finally {
      setLoading(false);
    }
  }

  async function forgetPassword() {
    try {
      if (!email) {
        toast.error("email field required..");
        return;
      }
      const response = await api.post("users/forget-password", {
        email,
      });
      if (response.status == 200) {
        sessionStorage.setItem("verifyEmail", email);
        navigate("/reset-password-otpverify");
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <section
      id="login"
      className="bg-white px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto grid max-w-5xl overflow-hidden border border-stone-200 bg-[#f7f6f2] md:grid-cols-2">
        <div className="relative flex min-h-64 flex-col justify-between overflow-hidden bg-stone-200 p-8 text-white sm:p-12 md:min-h-[520px]">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85"
            alt="A curated selection of timeless fashion"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-stone-950/35" />
          <p className="relative text-xs font-semibold tracking-[0.24em]">
            SHOPSPHERE — THE EVERYDAY EDIT
          </p>
          <p className="relative max-w-xs font-serif text-3xl italic leading-snug sm:text-4xl">
            Find the pieces that feel like you.
          </p>
        </div>

        <div className="flex items-center p-6 sm:p-10 lg:p-14">
          <div className="w-full">
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800">
              WELCOME BACK
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-stone-900">
              Log in to ShopSphere
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              Pick up where you left off.
            </p>
            <form
              className="mt-8 space-y-5"
              onSubmit={handleSubmit}
            >
              <div>
                <label
                  htmlFor="login-email"
                  className="text-sm font-medium text-stone-700"
                >
                  Email address
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/10"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <div>
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="login-password"
                    className="text-sm font-medium text-stone-700"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-xs font-medium text-emerald-800 transition hover:text-emerald-950"
                    onClick={forgetPassword}
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/10"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
              <button
                disabled={loading}
                type="submit"
                className="w-full rounded-full bg-stone-900 px-5 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800 focus:ring-offset-2"
              >
                {loading ?
                  <Spinner />
                : "Log in"}
              </button>
            </form>
            <h1 className="flex justify-center mt-1 text-black">or</h1>{" "}
            <GoogleLoginButton />
            <p className="mt-6 text-center text-sm text-stone-500">
              New to ShopSphere?{" "}
              <Link
                to="/signin"
                className="font-medium text-emerald-800 transition hover:text-emerald-950"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
