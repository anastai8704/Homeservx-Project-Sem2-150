import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["customer", "service_provider", "admin", "worker"],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);