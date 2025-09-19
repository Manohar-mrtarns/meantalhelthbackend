const axios = require("axios");

async function sendMessageToHuggingFace(userMessage) {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium",
      { inputs: userMessage },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const reply = response.data.generated_text || response.data[0]?.generated_text;
    return reply || "Sorry, I didn't understand that.";
  } catch (err) {
    console.error("HuggingFace API error:", err.message);
    return "Sorry, something went wrong.";
  }
}

module.exports = { sendMessageToHuggingFace };
