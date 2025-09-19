const express = require('express');
const router = express.Router();
const { getHelplines } = require('../controllers/emergencyController');

router.get('/', getHelplines);

module.exports = router;
