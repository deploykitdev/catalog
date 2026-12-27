// The server and the browser both load this file, so it follows customize.dist/application_config.js.
(() => {
  const factory = (AppConfig) => {
    // Part of every password's hash. Changing it locks everyone out.
    AppConfig.loginSalt = "${LOGIN_SALT}";

    // Without an account, people can still open and edit what is shared with them.
    const guestsCreate = "${GUESTS_CREATE}" === "yes";
    AppConfig.disableAnonymousPadCreation = !guestsCreate;
    AppConfig.disableAnonymousStore = !guestsCreate;

    return AppConfig;
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory(require("../www/common/application_config_internal.js"));
  } else if (typeof define !== "undefined" && define.amd) {
    define(["/common/application_config_internal.js"], factory);
  }
})();
