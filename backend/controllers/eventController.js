const Event = require("../models/Event");
const DeliveryLog = require("../models/DeliveryLog");
const axios = require("axios");
const generateSignature = require("../utils/generateSignature");

exports.createEvent = async (req, res) => {
  try {
    const { webhookId, type, payload } = req.body;
    const event = await Event.create({ user: req.user._id, webhook: webhookId, type, payload });

    // deliver asynchronously
    deliverEvent(event);
    res.status(201).json({ success: true, event });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

async function deliverEvent(event) {
  try {
    const webhook = await require("../models/Webhook").findById(event.webhook);
    const signature = generateSignature(event.payload, webhook.secret);

    const response = await axios.post(webhook.targetUrl, event.payload, {
      headers: { "x-webhook-signature": signature },
      timeout: 5000
    });

    await DeliveryLog.create({
      event: event._id,
      webhook: webhook._id,
      success: true,
      responseCode: response.status,
      responseBody: response.data
    });

    event.status = "sent";
    await event.save();
  } catch (err) {
    await DeliveryLog.create({
      event: event._id,
      webhook: event.webhook,
      success: false,
      responseCode: err.response?.status,
      responseBody: err.message
    });
    event.status = "failed";
    await event.save();
  }
}
