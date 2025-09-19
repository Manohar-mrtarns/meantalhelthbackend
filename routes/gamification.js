const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { getPoints, add } = require('../controllers/gamificationController');

router.get('/points', auth, getPoints);
router.post('/add', auth, add);

module.exports = router;
