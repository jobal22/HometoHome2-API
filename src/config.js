module.exports = {
  PORT: process.env.PORT || 8000,
  NODE_ENV: process.env.NODE_ENV || "development",
  Database_URL:
    process.env.Database_URL ||
    "postgres://nvlnuifk:F0AZ71EuraRyCWV8yisYcEqJm_shr3KW@ruby.db.elephantsql.com:5432/nvlnuifk",
  JWT_SECRET: process.env.JWT_SECRET || "change-this-secret",
  JWT_EXPIRY: process.env.JWT_EXPIRY || "20s",
  SECRET_KEY: "olliejumpshigh",
};
