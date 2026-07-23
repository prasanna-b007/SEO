const express = require('express');
const router = express.Router();
const { getReports, getReportById, deleteReport, downloadReportPdf } = require('../controllers/reportController');

router.get('/', getReports);
router.get('/:id', getReportById);
router.delete('/:id', deleteReport);
router.get('/:id/pdf', downloadReportPdf);

module.exports = router;
