// CryptPad's own defaults, from its image, with one change.
module.exports = {
  ...require("../config.local/config.example.js"),

  // Don't send the server's address and version to CryptPad's makers every day.
  blockDailyCheck: true,
};
