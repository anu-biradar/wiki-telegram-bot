const axios = require("axios");

async function getRandomWikiArticle() {
  try {
    const response = await axios.get(
      "https://en.wikipedia.org/api/rest_v1/page/random/summary",
      {
        headers: {
          "User-Agent": "WikiTelegramBot/1.0",
          "Accept": "application/json",
        },
      }
    );

    const data = response.data;

    return {
      title: data.title,
      summary: data.extract,
      url: data.content_urls.desktop.page,
    };
  } catch (error) {
    console.error("Error fetching Wikipedia:", error.message);
  }
}

module.exports = { getRandomWikiArticle };