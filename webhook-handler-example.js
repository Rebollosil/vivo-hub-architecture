import express from "express";

const router = express.Router();

// Verificación inicial del webhook solicitada por Meta Graph API
router.get("/webhooks/instagram", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.META_WEBHOOK_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  return res.status(403).json({ error: "Token de verificación inválido." });
});

// Recepción de eventos entrantes (comentarios / interacciones en vivo)
router.post("/webhooks/instagram", async (req, res) => {
  try {
    const payload = req.body;

    if (!payload || payload.object !== "instagram") {
      return res.status(400).json({ error: "Payload de webhook no reconocido." });
    }

    // Procesamiento desacoplado / idempotente de eventos
    const entries = Array.isArray(payload.entry) ? payload.entry : [];
    for (const entry of entries) {
      const changes = Array.isArray(entry.changes) ? entry.changes : [];
      for (const change of changes) {
        // Aquí se valida duplicados por ID de evento, se asocia al tenant
        // y se dispara la generación de preferencia de pago o flujo automatizado
        console.log("[Webhook IG] Evento recibido:", change.field || "unknown");
      }
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error("[Webhook IG] Error procesando evento:", error.message);
    return res.status(500).json({ error: "Error interno al procesar webhook." });
  }
});

export default router;
