const express = require('express');
const router = express.Router();
const { compareWebsites } = require('../controllers/compareController');

router.post('/', compareWebsites);

module.exports = router;
