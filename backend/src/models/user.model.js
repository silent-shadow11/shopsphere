import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    username: {
      type: String,
      require: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      trim: true,
    },
    fullname: {
      type: String,
      require: true,
    },
    phoneNumber: {
      type: String,
      trim: true,
    },
    avater: {
      type: String,
      default: "image/default_avatar.jpg",
    },
    avater_publicId: {
      type: String,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    refreshToken: {
      type: String,
    },
    isverified: {
      type: Boolean,
    },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", UserSchema);
