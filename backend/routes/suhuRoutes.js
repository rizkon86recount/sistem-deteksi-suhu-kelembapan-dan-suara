const express = require("express");
const router = express.Router();
const {
  postSuhu,
  getSuhu,
  postSuara,
  getSuara,
} = require("../controllers/suhuController");

router.post("/", postSuhu);
router.get("/", getSuhu);

router.post("/suara", postSuara);
router.get("/suara", getSuara);

module.exports = router;
