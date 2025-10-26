const crypto = require("crypto");

const generateSignature = (payload, secret) => {
  return crypto.createHmac("sha256", secret)
               .update(JSON.stringify(payload))
               .digest("hex");
};

module.exports = generateSignature;
