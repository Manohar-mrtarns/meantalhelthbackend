const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { addMood, getHistory, getToday } = require('../controllers/moodController');
const validate = require('../middlewares/validateZod');
const { addMoodSchema } = require('../validations/mood.schema');

router.post('/', auth, validate(addMoodSchema), addMood);
router.get('/history', auth, getHistory);
router.get('/today', auth, getToday);

module.exports = router;
