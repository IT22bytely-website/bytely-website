export const env = {
  host: process.env.HOST || "127.0.0.1",
  port: Number(process.env.PORT || 3000),
  data: process.env.DATA_DIR || "./data",
  notify: process.env.EMAIL_WEBHOOK_URL,
};
