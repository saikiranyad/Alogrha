const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  webhook: { type: mongoose.Schema.Types.ObjectId, ref: "Webhook" },
  type: { type: String, required: true },
  payload: { type: Object, required: true },
  status: { type: String, enum: ["pending", "sent", "failed"], default: "pending" },
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
