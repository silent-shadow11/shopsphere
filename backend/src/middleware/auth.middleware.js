import { User } from "../models/user.model.js";
import { Session } from "../models/session.model.js";
import { Apierror } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";

import crypto from "node:crypto";

export const AcessTokenverifyJWT = asyncHandler(
  async (req, res, next) => {
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    let decodedToken;
    let refreshRequired = false;
    let refreshTokenHash;

    try {
      decodedToken = jwt.verify(
        token,
        process.env.ACESS_TOKEN_SECRET
      );
    } catch (error) {
      const refreshToken = req.cookies?.refreshToken;

      if (!refreshToken) {
        throw new Apierror(401, "Refresh token required");
      }

      try {
        decodedToken = jwt.verify(
          refreshToken,
          process.env.REFRESH_TOKEN_SECRET
        );
      } catch (error) {
        throw new Apierror(401, "Invalid refresh token");
      }

      refreshTokenHash = crypto
        .createHash("sha256")
        .update(refreshToken)
        .digest("hex");

      refreshRequired = true;
    }

    const user = await User.findById(decodedToken.id)
      .select("-password -refreshToken");

    if (!user) {
      throw new Apierror(401, "Invalid user");
    }

    const session = await Session.findOne({
      _id: decodedToken.sessionId,
      user: decodedToken.id,
      revoked: false,
      ...(refreshRequired && { refreshTokenHash }),
    });

    if (!session) {
      throw new Apierror(401, "Session expired or revoked");
    }

    if (refreshRequired) {
      const newAccessToken = jwt.sign(
        {
          id: user._id,
          sessionId: session._id,
        },
        process.env.ACESS_TOKEN_SECRET,
        {
          expiresIn: "1d",
        }
      );

      res.cookie("accessToken", newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:
          process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });
    }

    req.session = session;
    req.user = user;

    next();
  }
);

export const RefreshTokenverifyJWT = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    throw new Apierror(401, "Refresh token required");
  }

  const decodedToken = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

  const user = await User.findById(decodedToken?.id).select(
    "-password -refreshToken",
  );

  if (!user) {
    throw new Apierror(401, "Invalid refresh token");
  }

  const session = await Session.findOne({
    _id: decodedToken?.sessionId,
    user: decodedToken?.id,
    revoked: false,
  });

  if (!session) {
    throw new Apierror(401, "Session expired or revoked");
  }

  req.session = session;
  req.user = user;

  next();
});
