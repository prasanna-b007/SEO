const mongoose = require('mongoose');
const Report = require('../models/Report');

const getReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ generatedAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error(`\n--- ERROR [reportController.js : getReports : Line 8] ---`);
    console.error(error.stack);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getReportById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const report = await Report.findById(id);
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json(report);
  } catch (error) {
    console.error(`\n--- ERROR [reportController.js : getReportById : Line 26] ---`);
    console.error(error.stack);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const report = await Report.findByIdAndDelete(id);
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json({ message: "Report deleted successfully" });
  } catch (error) {
    console.error(`\n--- ERROR [reportController.js : deleteReport : Line 44] ---`);
    console.error(error.stack);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const pdfGenerator = require('../services/pdfGenerator');

const downloadReportPdf = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const report = await Report.findById(id);
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    // Set headers for PDF download
    const domain = report.website?.domain || 'seo-report';
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${domain}.pdf`);

    // Stream PDF directly to response
    pdfGenerator.generatePdf(report, res);

  } catch (error) {
    console.error(`\n--- ERROR [reportController.js : downloadReportPdf : Line 71] ---`);
    console.error(error.stack);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getReports,
  getReportById,
  deleteReport,
  downloadReportPdf
};
