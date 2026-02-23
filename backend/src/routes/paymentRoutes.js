const express = require("express");
const router = express.Router();
const verifyGameAccess = require("../middleware/verifyGameAccess");

router.get("/play/:gameName", verifyGameAccess);

module.exports = router;