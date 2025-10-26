const express = require("express");
const { createEvent } = require("../controllers/eventController");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", auth, createEvent);

module.exports = router;
