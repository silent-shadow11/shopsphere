import mongoose, { Schema } from "mongoose";

const resetTokenSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  tokenHash: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    expires: 0,
  },
});

export const ResetToken = mongoose.model("ResetToken", resetTokenSchema);
