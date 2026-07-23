const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema(
  {
    website: {
      type: Object,
      required: true,
    },
    analysis: {
      type: Object,
      required: true,
    },
    summary: {
      type: Object,
      required: true,
    },
    recommendations: {
      type: Array,
      default: [],
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Report", ReportSchema);
