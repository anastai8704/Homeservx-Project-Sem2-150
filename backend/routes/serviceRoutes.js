import express from "express";
import Service from "../models/Service.js";

const router = express.Router();

// Get All Services
router.get("/all", async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    res.status(200).json(services);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

// Add Service
router.post("/add", async (req, res) => {
  try {

    const newService = new Service(req.body);

    await newService.save();

    res.status(201).json({
      message: "Service added successfully",
      service: newService
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

export default router;