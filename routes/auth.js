const express = require('express');
const router = express.Router();
const { signup, login, UserDetails } = require('../controllers/authController');
const validate = require('../middlewares/validateZod');
const { signupSchema, loginSchema } = require('../validations/auth.schema');
const authMiddleware = require("../middlewares/auth")

router.post('/signup', validate(signupSchema), signup);
router.post('/login', validate(loginSchema), login);
router.get("/userDetails",authMiddleware,UserDetails)

module.exports = router;
