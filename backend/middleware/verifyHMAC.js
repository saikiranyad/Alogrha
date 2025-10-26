const crypto = require("crypto");

const verifyHMAC = (req, res, next) => {
  const signature = req.headers["x-webhook-signature"];
  const secret = req.webhook?.secret || process.env.GLOBAL_WEBHOOK_SECRET;

  const expected = crypto.createHmac("sha256", secret)
                         .update(JSON.stringify(req.body))
                         .digest("hex");

  if (signature !== expected) {
    return res.status(401).json({ success: false, message: "Invalid signature" });
  }

  next();
};

module.exports = verifyHMAC;
