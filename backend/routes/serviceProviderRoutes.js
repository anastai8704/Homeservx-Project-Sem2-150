import express from "express";
import {
  createProfile,
  getAllRequests,
  updateStatus
} from "../controllers/serviceProviderController.js";

const router = express.Router();

router.post("/create", createProfile);
router.get("/all", getAllRequests);
router.put("/status/:id", updateStatus);

export default router;