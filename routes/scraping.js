const request = require("request");
const cheeiro = require("cheerio");
const express = require("express");
const fs = require("fs");
const he = require("he");
const path = require("path");
const spanishDb = require("../modules/spanish");

const auth = require("../middleware/auth");
const router = express.Router();

// @route     GET api/auth
// @desc      Get logged in user and return user
// @access    Private
router.post("/", auth, async (req, res) => {
  const { site } = req.body;
  request(site, (error, response, html) => {
    if (!error && response.statusCode == 200) {
      var $ = cheeiro.load(html);
      const output = $("body").html();

      let spanish = new spanishDb();

      spanish.loadBdFromFile();

      let t = output.replace(/<[^>]+>/g, "");

      $("script").each(function () {
        t = t.replace($(this).html(), "");
      });

      var decodedStripedHtml = he.decode(t);

      var textByLine = decodedStripedHtml.replace(/,/g, " ");
      textByLine = textByLine.replace(/(\r\n|\n|\r)/gm, " ");
      textByLine = textByLine.replace(/(\r\t|\t|\r)/gm, " ");
      textByLine = textByLine.replace(/ +(?= )/g, "");
      textByLine = textByLine.replace(/\./g, "");

      fs.writeFileSync("test", decodedStripedHtml);
      fs.writeFileSync("test2", textByLine);

      var r = spanish.analyseTextArrayLineal(textByLine);

      var resu = r.resu;

      return res.status(200).json({ data: resu, text: textByLine });
    } else {
      return res.status(409).json({ data: [] });
    }
  });
});

// @route     GET api/auth
// @desc      Get logged in user and return user
// @access    Private
router.post("/ia", auth, async (req, res) => {
  const { site } = req.body;
  request(site, async (error, response, html) => {
    if (!error && response.statusCode == 200) {
      var $ = cheeiro.load(html);
      const output = $("body").html();

      let t = output.replace(/<[^>]+>/g, "");

      $("script").each(function () {
        t = t.replace($(this).html(), "");
      });

      // Imports the Google Cloud client library
      const language = require("@google-cloud/language");

      // Instantiates a client
      const client = new language.LanguageServiceClient({
        projectId: "hypnotic-surfer-275100",
        keyFilename: path.resolve(__dirname, "config", "KeyFile.json"),
      });

      var decodedStripedHtml = he.decode(t);

      var textByLine = decodedStripedHtml.replace(/,/g, " ");
      textByLine = textByLine.replace(/(\r\n|\n|\r)/gm, " ");
      textByLine = textByLine.replace(/(\r\t|\t|\r)/gm, " ");
      textByLine = textByLine.replace(/ +(?= )/g, "");
      textByLine = textByLine.replace(/\./g, "");

      fs.writeFileSync("test", decodedStripedHtml);
      fs.writeFileSync("test2", textByLine);

      const document = {
        type: "PLAIN_TEXT",
        language: "ES",
        content: textByLine,
      };

      var [syntax] = await client.analyzeSyntax({
        document,
        encodingType: "UTF8",
      });

      var resu = [];

      syntax.tokens.forEach((part) => {
        resu.push({ word: part.text.content, token: part.partOfSpeech.tag });
      });

      return res.status(200).json({ data: resu, text: textByLine });
    } else {
      return res.status(409).json({ data: [] });
    }
  });
});

module.exports = router;
