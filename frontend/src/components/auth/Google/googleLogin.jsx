import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  setAdmin,
  setCart,
  setLogin,
  setProfile,
} from "../../../redux/slice/AuthSilce";
import { useGoogleLogin } from "@react-oauth/google";
import { toast } from "react-toastify";
import api from "../../../lib/axios";
import { setAuthLoading } from "../../../redux/slice/LoadingSilce";

function GoogleLoginButton() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const responseGoogle = async (authResult) => {
    try {
      dispatch(setAuthLoading(true));
      if (authResult.code) {
        const response = await api.post("/users/google", {
          code: authResult.code,
        });
        if (response?.status == 201) {
          dispatch(setProfile(response?.data?.data?._doc));
        } else {
          dispatch(setProfile(response?.data?.data));
        }

        if (response.data.data.role === "admin") {
          dispatch(setAdmin(true));
        }

        dispatch(setLogin(true));

        toast.success("Login successfully");

        try {
          const response = await api.get("/cart/getcart");
          // console.log(response?.data?.data);

          dispatch(setCart(response?.data?.data || []));
          // console.log(response);
        } catch (error) {
          console.error(error);
        }
        dispatch(setAuthLoading(false));
        navigate("/");
      }
    } catch (error) {
      console.log("Error", error);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: responseGoogle,
    onError: (error) => console.log("Google Login Error:", error),
    flow: "auth-code",
  });

  return (
    <button
      type="button"
      className="flex w-full items-center justify-center gap-3 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-800 hover:bg-stone-100 mt-2"
      onClick={() => {
        googleLogin();
      }}
    >
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        alt="Google"
        className="h-5 w-5"
      />
      Continue with Google
    </button>
  );
}

export default GoogleLoginButton;
