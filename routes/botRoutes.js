const { postRandomWiki } = require("../controllers/wikiController");

async function runBot() {
  await postRandomWiki();
}

module.exports = { runBot };