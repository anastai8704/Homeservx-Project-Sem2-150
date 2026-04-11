import Service from "../models/Service.js";



export const createService = [
  async (req, res) => {
    try {
      const service = new Service({
        providerEmail: req.body.providerEmail,
        serviceName: req.body.serviceName,
        servicePrice: req.body.servicePrice,
        description: req.body.description,
        category: req.body.category,
        duration: req.body.duration
      });

      await service.save();

      res.status(201).json(service);

    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error.message });
    }
  }
];