// remaining rate limit

import { OtpModel } from "../models/otp.model.js";
import { randomInt } from "crypto";
import { Apierror } from "./ApiError.js";
import crypto from "crypto";
import { sendEmail } from "./gmail.js";
import { ApiResponse } from "./ApiResponse.js";
import { PendingRegistration } from "../models/pendingRegistration.model.js";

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
    throw new Apierror(
      429,
      "Please wait 1 minute before requesting a new OTP",
    );
  }
  /// send email

  // Send email using Gmail API
  try {
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 20px auto; padding: 30px; border: 1px solid #e5e7eb; border-radius: 12px;">

      <h1 style="text-align: center; color: #2563eb;">
        ShopSphere
      </h1>

      <h2 style="color: #333;">Verify Your Email</h2>

      <p>Hello,</p>

      <p>
        Welcome to <strong>ShopSphere</strong>!
        We're excited to have you onboard.
      </p>

      <p>Use the following OTP to verify your email address:</p>

      <div style="background: #f3f4f6; padding: 20px; text-align: center; border-radius: 8px; margin: 25px 0;">
        <h1 style="color: #2563eb; letter-spacing: 10px; margin: 0;">
          ${otpData}
        </h1>
      </div>

      <p>This OTP will expire in <strong>5 minutes</strong>.</p>

      <p style="color: #dc2626;">
        For your security, never share this OTP with anyone.
      </p>

      <hr style="border: 0; border-top: 1px solid #eee;">

      <p style="font-size: 12px; color: #777;">
        If you didn't request this verification, please ignore this email.
      </p>

      <p>
        Best regards,<br>
        <strong>ShopSphere Team</strong>
      </p>

    </div>
  `;

    const info = await sendEmail(email, "Verify Your Email - ShopSphere", html);

    console.log("Email sent successfully:", info.id);

    return OTP;
  } catch (err) {
    console.error("Email sending failed:", err.message);

    if (OTP) {
      await OtpModel.deleteOne({ _id: OTP._id,otp:HashedOtp });
    }

    if (cleanupPendingOnError) {
      await PendingRegistration.findOneAndDelete({ email });
    }

    throw new Apierror(500, "Unable to send verification email");
  }
};

export { Otpgenerator };
