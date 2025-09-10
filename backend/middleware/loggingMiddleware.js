const axios = require("axios");

// Allowed values for stack & level
const ALLOWED_STACK = ["application", "database", "network"];
const ALLOWED_LEVEL = ["info", "warn", "error"];

function loggingMiddleware(apiUrl, accessToken) {
  return async (req, res, next) => {
    try {
      // Example log data
      const logData = {
        stack: "application",
        level: "info",
        package: "url-service",
        message: `URL shortened: ${req.body.url || req.originalUrl}`
      };

      // Validate values
      if (!ALLOWED_STACK.includes(logData.stack)) {
        throw new Error(`Invalid stack value: ${logData.stack}`);
      }
      if (!ALLOWED_LEVEL.includes(logData.level)) {
        throw new Error(`Invalid level value: ${logData.level}`);
      }

      // Send log to API
      await axios.post(apiUrl, logData, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        }
      });

      console.log("✅ Log sent successfully");
    } catch (error) {
      console.error("❌ Logging failed:", error.message);
    }

    next(); // Continue to next middleware
  };
}

module.exports = loggingMiddleware;
