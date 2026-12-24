import { Session } from "../models/session.model.js";
import { User } from "../models/user.model.js";
import { Apierror } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.js";
import { UploadOnCloudinary } from "../utils/cloudinary.js";
import fs from "fs";
import crypto from "crypto";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Otpgenerator } from "../utils/Otpgenerator.js";
import { PendingRegistration } from "../models/pendingRegistration.model.js";
import { isMatched } from "../utils/MatchOtp.js";
import { OtpModel } from "../models/otp.model.js";
import { OAuth2Client } from "google-auth-library";
import { ResetToken } from "../models/resetToken.model.js";

const generatedAcessToken = async (refreshToken) => {
  let decodedToken;

  try {
    decodedToken = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new Apierror(401, "Refresh Token Expired");
    }

    throw new Apierror(401, "Invalid Refresh Token");
  }

  const hashedRefreshToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");
  let session;
  try {
    session = await Session.findOne({
      user: decodedToken.id,
      refreshTokenHash: hashedRefreshToken,
      revoked: false,
    });
  } catch (error) {
    throw new Apierror(500, "DataBase Error...");
  }
  if (session == null) {
    throw new Apierror(404, "session expired");
  }

  let user;
  try {
    user = await User.findById(decodedToken.id);
  } catch (error) {
    throw Apierror(500, "database Error", error);
  }
  if (user == null) {
    throw new Apierror(404, "User not found");
  }

  const AcessToken = jwt.sign(
    {
      sessionId: session._id,
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
    process.env.ACESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY },
  );
  return AcessToken;
};

const generatedRefreshToken = async (req, userid) => {
  const session = await Session.create({
    user: userid,
    userAgent: req.headers["user-agent"],
    ipAddress: req.ip,
  });

  const refreshToken = jwt.sign(
    {
      id: userid,
      sessionId: session._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY },
  );

  const hashedRefreshToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");
  try {
    await session.updateOne({
      refreshTokenHash: hashedRefreshToken,
    });
  } catch (error) {
    await Session.findByIdAndDelete(session._id);
    throw new Apierror(400, "Session Create Failed..");
  }
  return { refreshToken, hashedRefreshToken, session };
};

const rotateRefreshAcessToken = async (session, oldhash) => {
  const refreshToken = jwt.sign(
    {
      id: session.user,
      sessionId: session._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
    },
  );

  const hashedRefreshToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  const updatedSession = await Session.findOneAndUpdate(
    {
      _id: session._id,
      refreshTokenHash: oldhash,
      revoked: false,
    },
    {
      $set: {
        refreshTokenHash: hashedRefreshToken,
      },
    },
    { new: true },
  );

  if (!updatedSession) {
    throw new Apierror(401, "Refresh Token Already Used");
  }

  const accessToken = jwt.sign(
    {
      sessionId: updatedSession._id,
      id: updatedSession.user,
    },
    process.env.ACESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY },
  );
  return { refreshToken, accessToken };
};

const verifyUser = asyncHandler(async (req, res) => {
  const oldRefreshToken = req.cookies?.refreshToken;

  if (!oldRefreshToken) {
    throw new Apierror(401, "Refresh Token required");
  }

  const oldHash = crypto
    .createHash("sha256")
    .update(oldRefreshToken)
    .digest("hex");

  const { refreshToken, accessToken } = await rotateRefreshAcessToken(
    req.session,
    oldHash,
  );

  return res
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 1 * 24 * 60 * 60 * 1000,
    })
    .status(200)
    .json({
      success: true,
      message: "Tokens rotated successfully",
    });
});

const sendOtptoUser = asyncHandler(async (req, res) => {
  const { username, email, password, fullname, role } = req.body;

  if (
    [username, email, password, fullname, role].some(
      (field) => !field || field.trim() === "",
    )
  ) {
    throw new Apierror(400, "All fields are required");
  }

  const avatarLocalPath = req?.files?.avatar?.[0]?.path;
  console.log(avatarLocalPath);
  //check existed user
  const existUser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existUser != null) {
    if (fs.existsSync(avatarLocalPath)) {
      fs.unlinkSync(avatarLocalPath);
    }
    throw new Apierror(409, "Username or email already exits");
  }

  let uploadImageResponse = null;
  if (avatarLocalPath) {
    uploadImageResponse = await UploadOnCloudinary(avatarLocalPath, "avatar");
  }

  const passwordHash = crypto
    .createHash("sha256")
    .update(String(password))
    .digest("hex");

  try {
    await PendingRegistration.findOneAndUpdate(
      { email },
      {
        username: username,
        password: passwordHash,
        email: email,
        fullname: fullname,
        avater: uploadImageResponse?.secure_url || null,
        avater_publicId: uploadImageResponse?.public_id || null,
        role: role,
        isverified: false,
      },
      {
        upsert: true,
        new: true,
      },
    );
  } catch (error) {
    if (uploadImageResponse?.public_id) {
      try {
        await cloudinary.uploader.destroy(uploadImageResponse.public_id);
      } catch (error) {
        console.error(error);
      }
    }

    if (error?.code === 11000) {
      throw new Apierror(409, "Username or email already exists");
    } else {
      throw new Apierror(
        400,
        error?.response?.message || "something went wrong..",
      );
    }
  }

  await Otpgenerator(email, 0);

  return res
    .status(200)
    .json(new ApiResponse(200, email, "Otp generated sucessfully..."));
});

const verifyOtp = asyncHandler(async (req, res) => {
  const isValid = await isMatched(req);

  if (!isValid) {
    throw new Apierror(400, "Invalid OTP");
  }

  const { email } = req.body;

  const pendingUser = await PendingRegistration.findOneAndUpdate(
    { email, isverified: false },
    {
      $set: {
        isverified: true,
      },
    },
    {
      new: true,
    },
  );

  if (!pendingUser) {
    throw new Apierror(404, "Registration not found");
  }

  await OtpModel.deleteOne({ email });

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Email verified successfully"));
});

const registerUser = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const pendingUser = await PendingRegistration.findOne({ email });

  if (!pendingUser) {
    throw new Apierror(404, "Registration request not found");
  }

  if (pendingUser.isverified !== true) {
    throw new Apierror(400, "Email is not verified");
  }

  const user = await User.create({
    username: pendingUser.username,
    password: pendingUser.password,
    email: pendingUser.email,
    fullname: pendingUser.fullname,
    avater: pendingUser.avater || null,
    avater_publicId: pendingUser.avater_publicId || null,
    role: pendingUser.role,
    isverified: true,
  });

  await PendingRegistration.deleteOne({ email });

  const { refreshToken, hashedRefreshToken } = await generatedRefreshToken(
    req,
    user._id,
  );
  user.refreshToken = hashedRefreshToken;

  await user.save();

  const accessToken = await generatedAcessToken(refreshToken);

  const isProduction = process.env.NODE_ENV === "production";

  return res
    .status(200)
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 day
    })
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 1 * 24 * 60 * 60 * 1000, // 1 day
    })
    .json(
      new ApiResponse(
        200,
        {
          user: {
            _id: user._id,
            username: user.username,
            email: user.email,
            fullname: user.fullname,
            avater: user.avater,
            role: user.role,
          },
        },
        "User create Successfully",
      ),
    );
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req?.body;
  if (!email || !password) {
    throw new Apierror(401, "email and password are required");
  }
  const PasswordHash = crypto
    .createHash("sha256")
    .update(password)
    .digest("hex");
  let user;
  try {
    user = await User.findOne({
      email: email,
      password: PasswordHash,
    }).select("-password");
  } catch (error) {
    throw new Apierror(500, "Database Error..");
  }

  if (!user) {
    throw new Apierror(400, "email or password Incorrect..");
  }

  const { refreshToken, hashedRefreshToken, session } =
    await generatedRefreshToken(req, user._id);
  const accessToken = await generatedAcessToken(refreshToken);

  const isProduction = process.env.NODE_ENV === "production";

  user.refreshToken = hashedRefreshToken;
  await user.save();
  ((req.user = user), (req.session = session));
  return res
    .status(200)
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, //
    })
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 1 * 24 * 60 * 60 * 1000, //
    })
    .json(new ApiResponse(200, user, "user login sucessfully..."));
});

const logoutUser = asyncHandler(async (req, res) => {
  const session = req.session;
  if (session.revoked) {
    throw new Apierror(404, "user not logged in...");
  }
  session.revoked = true;
  await session.save();
  return res
    .status(200)
    .clearCookie("accessToken")
    .clearCookie("refreshToken")
    .json(new ApiResponse(200, "user logged out"));
});

const logoutAlldevice = asyncHandler(async (req, res) => {
  const user = req.user;
  if (!user) {
    throw new Apierror(404, "user not found..");
  }
  await Session.deleteMany({
    user: user._id,
  });

  return res
    .status(200)
    .clearCookie("accessToken")
    .clearCookie("refreshToken")
    .json(new ApiResponse(200, "logout from all device sucessfully.."));
});

const refreshAccessToken = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    throw new Apierror(404, "refreshToken required...");
  }
  const accessToken = await generatedAcessToken(refreshToken);

  if (!accessToken) {
    throw new Apierror(
      404,
      "something went wrong while genereated acesstoken..",
    );
  }

  const isProduction = process.env.NODE_ENV === "production";

  res
    .status(200)
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 1 * 24 * 60 * 60 * 1000, //
    })
    .json(new ApiResponse(200, "AccessToken create successfully..."));
});

const changeCurrentPassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    throw new Apierror(404, "user not found..");
  }
  const { oldpassword, newpassword } = req?.body;
  if (!oldpassword || !newpassword) {
    throw new Apierror(404, "oldpassword and newpassword required...");
  }

  const DatabasePassword = user.password;

  const oldpasswordHash = crypto
    .createHash("sha256")
    .update(String(oldpassword))
    .digest("hex");

  if (DatabasePassword !== oldpasswordHash) {
    throw new Apierror(400, "Oldpassword not matched...");
  }

  const PasswordHash = crypto
    .createHash("sha256")
    .update(String(newpassword))
    .digest("hex");

  if (PasswordHash === oldpasswordHash) {
    throw new Apierror(409, "oldpassword and newpassword same... ");
  }

  await User.findByIdAndUpdate(user._id, {
    password: PasswordHash,
  });
  await Session.deleteMany({ user: req.user._id });

  return res
    .status(200)
    .clearCookie("accessToken")
    .clearCookie("refreshToken")
    .json(new ApiResponse(200, "Password Change Sucessfully..."));
});

const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    throw new Apierror(404, "User do not find...");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, user, "user fetch sucessfully..."));
});

const auth0Login = asyncHandler(async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      throw new Apierror(400, "Authorization code is required");
    }

    const client = new OAuth2Client(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
    );

    const { tokens } = await client.getToken({
      code,
      redirect_uri: "postmessage",
    });

    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const {
      sub,
      email,
      email_verified,
      name,
      picture,
      given_name,
      family_name,
    } = payload;

    let user = await User.findOne({ email }).select("-password");

    if (user) {
      const { refreshToken, hashedRefreshToken, session } =
        await generatedRefreshToken(req, user._id);
      const accessToken = await generatedAcessToken(refreshToken);

      user.refreshToken = hashedRefreshToken;
      await user.save();
      ((req.user = user), (req.session = session));

      const isProduction = process.env.NODE_ENV === "production";

      return res
        .status(200)
        .cookie("refreshToken", refreshToken, {
          httpOnly: true,
          secure: isProduction,
          sameSite: isProduction ? "none" : "lax",
          maxAge: 7 * 24 * 60 * 60 * 1000, //
        })
        .cookie("accessToken", accessToken, {
          httpOnly: true,
          secure: isProduction,
          sameSite: isProduction ? "none" : "lax",
          maxAge: 1 * 24 * 60 * 60 * 1000, //
        })
        .json(new ApiResponse(200, user, "user login sucessfully..."));
    } else {
      // console.log(1);
      const user = await User.create({
        username: given_name,
        fullname: name,
        email: email,
        isverified: email_verified,
        ...(picture && { avater: picture }),
      });
      // console.log(2);

      const { refreshToken, hashedRefreshToken } = await generatedRefreshToken(
        req,
        user._id,
      );
      user.refreshToken = hashedRefreshToken;

      await user.save();

      const accessToken = await generatedAcessToken(refreshToken);

      const { password, refreshToken: storedRefreshToken, ...safeUser } = user;

      const isProduction = process.env.NODE_ENV === "production";

      // console.log(3);
      return res
        .status(201)
        .cookie("refreshToken", refreshToken, {
          httpOnly: true,
          secure: isProduction,
          sameSite: isProduction ? "none" : "lax",
          maxAge: 7 * 24 * 60 * 60 * 1000, // 7 day
        })
        .cookie("accessToken", accessToken, {
          httpOnly: true,
          secure: isProduction,
          sameSite: isProduction ? "none" : "lax",
          maxAge: 1 * 24 * 60 * 60 * 1000, // 1 day
        })
        .json(new ApiResponse(201, safeUser, "User create Successfully"));
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Google authentication failed",
    });
  }
});

const fogetPassword = asyncHandler(async (req, res) => {
  const { email } = req?.body;
  const user = await User.findOne({ email: email });
  if (user) {
    await Otpgenerator(email, 0);
    return res
      .status(200)
      .json(new ApiResponse(200, email, "Otp generated sucessfully..."));
  } else {
    throw new Apierror(400, "Email not registered..");
  }
});

const resendOtp = asyncHandler(async (req, res) => {
  const email = req.body?.email?.trim();
  if (!email) {
    throw new Apierror(400, "Email is required");
  }

  const [registeredUser, pendingUser] = await Promise.all([
    User.findOne({ email }),
    PendingRegistration.findOne({ email, isverified: false }),
  ]);

  if (!registeredUser && !pendingUser) {
    throw new Apierror(404, "Email not registered");
  }

  await Otpgenerator(email, 0, { cleanupPendingOnError: false });

  return res
    .status(200)
    .json(new ApiResponse(200, email, "Otp generated sucessfully..."));
});

const forgetPasswordOtpVerify = asyncHandler(async (req, res) => {
  const { otp, email } = req.body;
  console.log(otp);

  console.log(email);
  if (!otp) {
    throw new Apierror(400, "OTP is required");
  }

  const hashedInputOTP = crypto
    .createHash("sha256")
    .update(String(otp))
    .digest("hex");

  let verifyotp;
  try {
    verifyotp = await OtpModel.findOneAndDelete({
      email: email,
      otp: hashedInputOTP,
      expireAt: { $gt: new Date() },
    });
    console.log(verifyotp);
  } catch (error) {
    throw new Apierror(500, error);
  }
  if (verifyotp == null) {
    throw new Apierror(400, "OTP not matched or expired");
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  const tokenHash = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  await ResetToken.findOneAndUpdate(
    { email: email },
    {
      tokenHash,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    },
    { upsert: true },
  );

  const isProduction = process.env.NODE_ENV === "production";
  return res
    .status(200)
    .cookie("resetToken", resetToken, {
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 5 * 60 * 1000, //5min
      path: "/",
    })
    .json(new ApiResponse(200, verifyotp, "otp verify successfully..."));
});

const resetPassword = asyncHandler(async (req, res) => {
  const { password } = req.body;
  const resetToken = req.cookies?.resetToken;
  if (!resetToken) {
    throw new Apierror(401, "Reset token is missing");
  }
  if (!password) {
    throw new Apierror(401, "password is required...");
  }
  const tokenHash = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  const ispresent = await ResetToken.findOneAndDelete({
    tokenHash: tokenHash,
    expiresAt: { $gt: new Date() },
  });

  if (!ispresent) {
    throw new Apierror(401, "Invalid or expired reset token");
  }

  const email = ispresent.email;
  const passwordHash = crypto
    .createHash("sha256")
    .update(String(password))
    .digest("hex");
  const user = await User.findOneAndUpdate(
    { email: email },
    { password: passwordHash },
  ).select("-password");

  if (!user) {
    throw new Apierror(400, "user not found");
  }
  return res
    .status(200)
    .clearCookie("resetToken")
    .json(new ApiResponse(200, {}, "user "));
});

export {
  generatedAcessToken,
  generatedRefreshToken,
  sendOtptoUser,
  loginUser,
  logoutUser,
  logoutAlldevice,
  refreshAccessToken,
  changeCurrentPassword,
  getCurrentUser,
  registerUser,
  verifyOtp,
  rotateRefreshAcessToken,
  verifyUser,
  auth0Login,
  fogetPassword,
  resendOtp,
  forgetPasswordOtpVerify,
  resetPassword,
};
