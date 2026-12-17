import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  serviceName: {
    type: String,
    required: true
  },
  servicePrice: {
    type: Number,
    required: true
  },
  description: {
    type: String
  },
  category: {
    type: String
  },
  duration: {
    type: String
  }
}, { timestamps: true });

export default mongoose.model("Service", serviceSchema);