const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { createPost, list, like, comment } = require('../controllers/forumController');
const validate = require('../middlewares/validateZod');
const { postSchema } = require('../validations/forum.schema');

router.post('/post', auth, validate(postSchema), createPost);
router.get('/posts', list);
router.post('/like/:id', auth, like);
router.post('/comment/:id', auth, comment);

module.exports = router;
