const Webhook = require("../models/Webhook");

exports.createWebhook = async (req, res) => {
  try {
    const { name, targetUrl, secret } = req.body;
    const webhook = await Webhook.create({ user: req.user._id, name, targetUrl, secret });
    res.status(201).json({ success: true, webhook });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getWebhooks = async (req, res) => {
  const webhooks = await Webhook.find({ user: req.user._id });
  res.json(webhooks);
};
