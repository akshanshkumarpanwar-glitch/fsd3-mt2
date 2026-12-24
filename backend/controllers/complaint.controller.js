const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");

// POST /api/complaints - create complaint
exports.createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create(req.body);
    res.status(201).json({ message: "Complaint submitted successfully", complaint });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET /api/complaints - list, search and filter
exports.getComplaints = async (req, res) => {
  try {
    const filter = {};
    if (req.query.rollNumber) filter.rollNumber = { $regex: req.query.rollNumber, $options: "i" };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/complaints/:id - get one complaint
exports.getComplaintById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/complaints/:id - update complaint/status
exports.updateComplaint = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.status(200).json({ message: "Complaint updated successfully", complaint });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE /api/complaints/:id - delete complaint
exports.deleteComplaint = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.status(200).json({ message: "Complaint deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
