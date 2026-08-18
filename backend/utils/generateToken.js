const { v4: uuidv4 } = require("uuid");

/**
 * Generates a unique 8-character alphanumeric share token
 */
const generateToken = () => {
  return uuidv4().replace(/-/g, "").substring(0, 12);
};

module.exports = generateToken;
