import mongoose from "mongoose";

const ServiceProviderSchema = new mongoose.Schema({
  email: { type: String, required: true },
  phone: String,
  experience: String,
  description: String,
  address: String,
  city: String,
  state: String,
  pincode: String,
  workingDays: String,
  workingHours: String,
  requestStatus: {
    type: String,
    default: "pending"
  }
}, { timestamps: true });

export default mongoose.model("ServiceProvider", ServiceProviderSchema);