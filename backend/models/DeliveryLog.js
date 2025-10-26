const mongoose = require("mongoose");

const deliverySchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  webhook: { type: mongoose.Schema.Types.ObjectId, ref: "Webhook", required: true },
  attempt: { type: Number, default: 1 },
  responseCode: Number,
  responseBody: String,
  success: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("DeliveryLog", deliverySchema);
