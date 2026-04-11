import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import dns from "dns";

import authRoutes from "./routes/auth.js";
import serviceProviderRoutes from "./routes/serviceProviderRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import uploadRoute from "./routes/uploadRoute.js";
import paymentRoutes from "./routes/paymentRoutes.js";

dotenv.config();

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();   // ✅ app pehle create karo

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/serviceprovider", serviceProviderRoutes);
app.use("/api/service", serviceRoutes);
app.use("/api/upload", uploadRoute);
app.use("/api/payment", paymentRoutes);  // ✅ ab sahi jagah

mongoose.connect(process.env.MONGO_URI)
.then(async () => {
  console.log("MongoDB Connected");

  const testSchema = new mongoose.Schema({
    name: String
  });

  const Test = mongoose.model("Test", testSchema);

  await Test.create({ name: "test data" });

})
.catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});