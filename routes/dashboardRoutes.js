const express = require('express');
const router = express.Router();
const { getSummary } = require('../controllers/dashboardController');

router.get('/dashboard/summary', getSummary);

module.exports = router;
