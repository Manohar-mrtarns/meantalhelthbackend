const express = require("express");
const router = express.Router();
const { sendMessageToHuggingFace } = require("../controllers/chatbotController");
const authMiddleware = require("../middlewares/auth"); // agar JWT use kar rahe ho
const { GoogleGenerativeAI} = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI("AIzaSyCaocabgwCD6tqaGtZ1GMACVfWethEff00");



router.post("/message", authMiddleware, async (req, res) => {
  const { message } = req.body;
   const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const result = await model.generateContent(message);
  console.log(result.response.text());
  return res.json({mag:result.response.text()})


});








module.exports = router;
