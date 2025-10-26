const express = require("express");
const { createWebhook, getWebhooks } = require("../controllers/webhookController");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", auth, createWebhook);
router.get("/", auth, getWebhooks);

module.exports = router;
