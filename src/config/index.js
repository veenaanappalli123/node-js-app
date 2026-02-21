const env = process.env.NODE_ENV || "dev";

console.log("Running in environment:", env);

const config = require(`./${env}`);

module.exports = config;
