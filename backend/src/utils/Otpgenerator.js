// remaining rate limit

import { OtpModel } from "../models/otp.model.js";
import { randomInt } from "crypto";
import { Apierror } from "./ApiError.js";
import crypto from "crypto";

import { PendingRegistration } from "../models/pendingRegistration.model.js";
import { sendEmail } from "../helper/sendVerificationEmail.js";
import { OtpEmailTemplate } from "../email/email.js";

const OTP_RESEND_COOLDOWN_MS = 60 * 1000;
const OTP_EXPIRY_MS = 5 * 60 * 1000;

const Otpgenerator = async (
  email,
  prevAttempt = 0,
  { cleanupPendingOnError = true } = {},
) => {
  try {
    await OtpModel.updateOne(
      { email },
      {
        $setOnInsert: {
          email,
          attempts: 0,
          createdAt: new Date(0),
        },
      },
      { upsert: true },
    );
  } catch (error) {
    throw new Apierror(500, "Database Error");
  }

  //create Otp...
  const otpData = randomInt(100000, 1000000);
  const HashedOtp = crypto
    .createHash("sha256")
    .update(String(otpData))
    .digest("hex");

  let OTP = null;
  const now = new Date();
  try {
    OTP = await OtpModel.findOneAndUpdate(
      {
        email: email,
        createdAt: {
          $lte: new Date(now.getTime() - OTP_RESEND_COOLDOWN_MS),
        },
      },
      {
        $set: {
          otp: HashedOtp,
          expireAt: new Date(now.getTime() + OTP_EXPIRY_MS),
          createdAt: now,
        },
        $inc: {
          attempts: 1,
        },
      },
      { new: true },
    );
  } catch (error) {
    throw new Apierror(500, "Unexpected database Error");
  }

  if (!OTP) {
    throw new Apierror(429, "Please wait 1 minute before requesting a new OTP");
  }
  /// send email

  // Send email using resend
  try {
    const data = await sendEmail(
      email,
      "ShopSphere OTP Verification",
      OtpEmailTemplate(otpData),
    );
    if (data) {
      console.log("Email sent successfully:");

      return OTP;
    }
  } catch (error) {
    console.error("Email sending failed:", error.message);

    if (OTP) {
      await OtpModel.deleteOne({ _id: OTP._id, otp: HashedOtp });
    }

    if (cleanupPendingOnError) {
      await PendingRegistration.findOneAndDelete({ email });
    }

    throw new Apierror(500, "Unable to send verification email");
  }
};

export { Otpgenerator };
