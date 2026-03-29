const axios = require("axios");
const { BOT_TOKEN, CHAT_ID } = require("../config/env");

async function sendMessage(message) {
  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    await axios.post(url, {
      chat_id: CHAT_ID,
      text: message,
      parse_mode: "Markdown",
    });

    console.log("Message sent successfully!");
  } catch (error) {
    console.error("Error sending message:", error.message);
  }
}

module.exports = { sendMessage };