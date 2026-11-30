// Small helper so every assignment handles errors the same way
import express from "express";

export function createApp() {
  const app = express();
  app.use(express.json());

  // Invalid JSON body -> 400 instead of a crash
  app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
      return res.status(400).json({ error: "Request body must be valid JSON" });
    }
    next(err);
  });

  return app;
}

// Sends the AI answer, or 502 if the model gave back nothing
export function sendAnswer(res, text) {
  if (!text) {
    return res.status(502).json({ error: "AI service returned an empty answer" });
  }
  return res.status(200).json({ response: text });
}

export function sendUpstreamError(res, error, label) {
  console.error(`${label} failed:`, error?.message || error);
  return res.status(502).json({ error: "AI service failed. Please try again." });
}

export function start(app, port, name) {
  app.listen(port, () => console.log(`${name} running on http://localhost:${port}`));
}
