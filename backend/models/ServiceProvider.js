import mongoose from "mongoose";

const ServiceProviderSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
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

ServiceProviderSchema.index({ownerId:1},{unique:true,partialFilterExpression:{ownerId:{$type:'objectId'}}});
export default mongoose.model("ServiceProvider", ServiceProviderSchema);