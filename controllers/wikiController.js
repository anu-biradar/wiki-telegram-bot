const { getRandomWikiArticle } = require("../services/wikiService");
const { sendMessage } = require("../services/telegramService");

async function postRandomWiki() {
  const article = await getRandomWikiArticle();

  if (!article) return;

  const message = `📚 *${article.title}*\n\n${article.summary}\n\n🔗 [Read more](${article.url})`;

  await sendMessage(message);
}

module.exports = { postRandomWiki };