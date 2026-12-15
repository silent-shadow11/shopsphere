import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import api from "../../lib/axios";
import { setProfile } from "../../redux/slice/AuthSilce";
import { toast } from "react-toastify";
import Spinner from "../loaders/spinner";

function ProfileEdit() {
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!avatarFile) {
      setAvatarPreview("");
      return undefined;
    }
    const previewUrl = URL.createObjectURL(avatarFile);
    setAvatarPreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [avatarFile]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    if (!fullname && !username && !avatarPreview && !phoneNumber) {
      toast.error("Minimum 1 field to require");
    }

    console.log(phoneNumber);
    if (fullname || username || phoneNumber) {
      try {
        const response = await api.post("/users/UpdateAccountDetails", {
          fullname,
          username,
          phoneNumber,
        });
        console.log(response?.data?.data);
        dispatch(setProfile(response?.data?.data));
        toast.success("Update Sucessfully...");
      } catch (error) {
        console.error("Account update failed...");
        toast.error("Update failed...");
      }
    }

    if (avatarPreview) {
      try {
        const formData = new FormData();
        formData.append("avatar", avatarFile);
        const response = await api.post("/users/UpdateAvatar", formData);
        dispatch(setProfile(response?.data?.data));
        toast.success("Update Sucessfully...");
        console.log(response);
      } catch (error) {
        console.error(error);
        toast.error("Update failed...");
      }
    }
    setLoading(false);
  };

  return (
    <section className="min-h-screen bg-[#F7F6F2] px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-xl border border-[#E7E5E4] bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#064E3B]">
          PROFILE SETTINGS
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#1C1917]">
          Edit your profile
        </h1>
        <p className="mt-2 text-sm text-[#78716C]">
          Update your name and profile photo.
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="fullname"
              className="text-sm font-medium text-[#1C1917]"
            >
              Full name
            </label>
            <input
              id="fullname"
              name="fullname"
              type="text"
              placeholder="Enter your full name"
              className="mt-2 w-full border border-[#D6D3D1] bg-white px-4 py-3 text-sm text-[#1C1917] outline-none transition placeholder:text-[#A8A29E] focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10"
              onChange={(e) => setFullname(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="phoneNumber"
              className="text-sm font-medium text-[#1C1917]"
            >
              Phone Number
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="text"
              placeholder="Enter your Phone Number"
              className="mt-2 w-full border border-[#D6D3D1] bg-white px-4 py-3 text-sm text-[#1C1917] outline-none transition placeholder:text-[#A8A29E] focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10"
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="username"
              className="text-sm font-medium text-[#1C1917]"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter your username"
              className="mt-2 w-full border border-[#D6D3D1] bg-white px-4 py-3 text-sm text-[#1C1917] outline-none transition placeholder:text-[#A8A29E] focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="avater"
              className="text-sm font-medium text-[#1C1917]"
            >
              Avatar image
            </label>
            <input
              id="avater"
              name="avater"
              type="file"
              accept="image/*"
              className="mt-2 block w-full border border-[#D6D3D1] bg-white text-sm text-[#78716C] file:mr-4 file:border-0 file:bg-[#E8F1ED] file:px-4 file:py-3 file:text-sm file:font-medium file:text-[#064E3B] hover:file:bg-[#D8E8E0]"
              onChange={(event) =>
                setAvatarFile(event.target.files?.[0] ?? null)
              }
            />
            {avatarPreview && (
              <img
                src={avatarPreview}
                alt="Selected avatar preview"
                className="mt-3 h-16 w-16 rounded-full border border-stone-200 object-cover"
              />
            )}
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-[#064E3B] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#043C2D] focus:outline-none focus:ring-2 focus:ring-[#064E3B] focus:ring-offset-2"
            onClick={(event) => handleSubmit(event)}
          >
            {loading ?
              <Spinner />
            : "Save Changes"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default ProfileEdit;
