import { OtpModel } from "../models/otp.model.js";
import { Apierror } from "./ApiError.js";
import crypto from "crypto";

export const isMatched = async (req) => {
  const { otp: UserInputOtp, email } = req.body;

  console.log(UserInputOtp);

  if (!UserInputOtp) {
    throw new Apierror(400, "OTP is required");
  }

  const hashedInputOTP = crypto
    .createHash("sha256")
    .update(String(UserInputOtp))
    .digest("hex");

  let otp;
  try {
    otp = await OtpModel.findOneAndDelete({
      email: email,
      otp: hashedInputOTP,
      expireAt: { $gt: new Date() },
    });
    console.log(otp);
  } catch (error) {
    if (otp == null) {
      throw new Apierror(
        400,
        "OTP not found or expired. Please request a new OTP",
      );
    }
    throw new Apierror(500, "database Error");
  }
  if (otp == null) {
    throw new Apierror(
      400,
      "OTP not found or expired. Please request a new OTP",
    );
  }
  return true;
};
