import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8787;

app.post("/api/create-payment-intent", async (req, res) => {
  try {
    const {
      amount,
      currency_code,
      gateway_account_id: bodyGatewayAccountId,
    } = req.body || {};
    if (!amount || !currency_code) {
      return res
        .status(400)
        .json({ error: "amount and currency_code required" });
    }

    const site = process.env.VITE_CHARGEBEE_SITE || process.env.CHARGEBEE_SITE;
    const apiKey = process.env.CHARGEBEE_API_KEY;
    const envGatewayAccountId =
      process.env.CHARGEBEE_GATEWAY_ACCOUNT_ID || "gw_199JYUV0BNwj515KG";
    if (!site || !apiKey) {
      return res.status(500).json({ error: "Server Chargebee config missing" });
    }

    const url = "https://" + site + ".chargebee.com/api/v2/payment_intents";
    const params = new URLSearchParams();
    params.append("amount", String(amount));
    params.append("currency_code", currency_code);
    params.append("payment_method_type", "card");
    params.append("payment_initiator", "customer");
    const gatewayAccountId = bodyGatewayAccountId || envGatewayAccountId;
    if (gatewayAccountId) {
      params.append("gateway_account_id", gatewayAccountId);
    }

    console.log(params.toString());

    const cbRes = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(apiKey + ":").toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    let data;
    try {
      data = await cbRes.json();
    } catch (e) {
      const text = await cbRes.text();
      return res.status(cbRes.status).json({ error: "non-json", body: text });
    }
    if (!cbRes.ok) {
      return res.status(cbRes.status).json(data);
    }

    return res.json(data.payment_intent || data);
  } catch (e) {
    return res
      .status(500)
      .json({ error: e?.message || "Failed to create payment intent" });
  }
});

app.listen(PORT, () => {
  console.log("Server listening on http://localhost:" + PORT);
});
