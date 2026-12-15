import { useState } from "react";
import { toast } from "react-toastify";
import api from "../../../lib/axios";
import { Link, useNavigate } from "react-router-dom";

function ResetPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(newPassword);
    if (newPassword != confirmPassword) {
      toast.error("Password are mismatched..");
    }

    try {
      const response = await api.post("users/resetPassword", {
        password: newPassword,
      });

      toast.success("Password reset sucessfully");
      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.message || "Password reset failed");
    }
  };
  return (
    <section
      className="grid min-h-screen place-items-center bg-[#f7f6f2] px-5 py-8 text-stone-900"
      aria-labelledby="reset-password-title"
    >
      <div className="w-full max-w-md border border-stone-200 bg-white p-7 text-center shadow-[0_18px_50px_rgb(28_25_23_/_7%)] sm:p-12">
        <div
          className="mx-auto mb-6 grid size-12 place-items-center rounded-full bg-emerald-950 font-serif text-2xl text-white"
          aria-hidden="true"
        >
          S
        </div>

        <p className="mb-2 text-[0.7rem] font-bold tracking-[0.2em] text-emerald-800">
          ACCOUNT RECOVERY
        </p>
        <h1
          id="reset-password-title"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Reset your password
        </h1>
        <p className="mt-3 mb-8 text-sm leading-6 text-stone-500">
          Enter a new password below to regain access to your ShopSphere
          account.
        </p>

        <form
          className="space-y-5 text-left"
          onSubmit={handleSubmit}
        >
          <div>
            <label
              htmlFor="new-password"
              className="mb-2 block text-sm font-semibold text-stone-700"
            >
              New password
            </label>
            <input
              id="new-password"
              name="newPassword"
              type="password"
              value={newPassword}
              autoComplete="new-password"
              placeholder="Enter new password"
              className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-emerald-800 focus:ring-4 focus:ring-emerald-800/10"
              onChange={(event) => setNewPassword(event.target.value)}
              required
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="mb-2 block text-sm font-semibold text-stone-700"
            >
              Confirm password
            </label>
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              autoComplete="new-password"
              placeholder="Re-enter new password"
              className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-emerald-800 focus:ring-4 focus:ring-emerald-800/10"
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
            <p className="mt-2 text-xs text-stone-400">
              Use at least 8 characters with a mix of letters and numbers.
            </p>
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-stone-900 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Reset password
          </button>
        </form>

        <p className="mt-6 text-sm text-stone-500">
          Remembered your password?{" "}
          <Link
            to={"/login"}
            className="font-semibold text-emerald-800 hover:text-emerald-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Back to log in
          </Link>
        </p>
      </div>
    </section>
  );
}

export default ResetPassword;
