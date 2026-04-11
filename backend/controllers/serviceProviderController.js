import ServiceProvider from "../models/ServiceProvider.js";

// CREATE PROFILE
export const createProfile = async (req, res) => {
  try {
    const profile = new ServiceProvider({
      ...req.body,
      requestStatus: "pending"
    });

    await profile.save();
    res.status(201).json(profile);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// GET ALL REQUESTS (ADMIN)
export const getAllRequests = async (req, res) => {
  try {
    const requests = await ServiceProvider.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStatusByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const provider = await ServiceProvider.findOne({ email });

    if (!provider) {
      return res.json({ status: "not_created" });
    }

    res.json({ status: provider.requestStatus });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// UPDATE STATUS
export const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await ServiceProvider.findByIdAndUpdate(
      id,
      { requestStatus: status },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};