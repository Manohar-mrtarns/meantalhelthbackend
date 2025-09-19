const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { list, get, create } = require('../controllers/meditationController');

router.get('/', auth, list);
router.get('/:id', auth, get);
router.post('/', auth, create); // restrict to admin in production

module.exports = router;
