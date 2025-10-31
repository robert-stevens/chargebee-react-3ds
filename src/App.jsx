import { useRef, useState } from "react";
import { CardComponent } from "@chargebee/chargebee-js-react-wrapper";
import "./App.css";

function App() {
  const cardRef = useRef(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [country, setCountry] = useState("ZA");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setStatus("Authorizing 3DS...");

    try {
      // Create a payment intent on your server
      const res = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(import.meta.env.VITE_TEST_AMOUNT || 50000),
          currency_code: import.meta.env.VITE_TEST_CURRENCY || "ZAR",
          payment_method_type: "card",
          gateway_account_id:
            import.meta.env.VITE_CHARGEBEE_GATEWAY_ACCOUNT_ID ||
            "gw_199JYUV0BNwj515KG",
          payment_initiator: "customer",
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server error: ${res.status} ${text}`);
      }

      const paymentIntent = await res.json();

      const updatedPaymentIntent = await cardRef.current.authorizeWith3ds(
        paymentIntent,
        {
          customer: {
            email: email || undefined,
            firstName: name?.split(" ")[0] || undefined,
            lastName: name?.split(" ").slice(1).join(" ") || undefined,
            billingAddress: {
              country: country || undefined,
              line1: line1 || undefined,
              city: city || undefined,
              zip: zip || undefined,
            },
          },
          paymentMethodDetails: {
            billingAddress: {
              country: country || undefined,
              line1: line1 || undefined,
              city: city || undefined,
              zip: zip || undefined,
            },
            card: {
              name: name || undefined,
            },
          },
        },
        {
          error: (err) => {
            console.error("3DS error", err);
            setError(err?.message || "3DS authorization failed");
          },
        }
      );

      setStatus(
        `3DS Authorized. Payment Intent ID: ${
          updatedPaymentIntent?.id || "unknown"
        }`
      );
    } catch (e) {
      setError(e?.message || "3DS authorization failed");
      setStatus("");
    }
  }

  return (
    <div className="container">
      <h1>Chargebee 3DS Test</h1>
      <form onSubmit={handleSubmit} id="payment-form">
        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 12,
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email (required by Paystack)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            style={{ width: 80 }}
          />
          <input
            type="text"
            placeholder="Address line1"
            value={line1}
            onChange={(e) => setLine1(e.target.value)}
            style={{ minWidth: 200 }}
          />
          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <input
            type="text"
            placeholder="Postal code"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            style={{ width: 120 }}
          />
        </div>
        <CardComponent
          ref={cardRef}
          currency={import.meta.env.VITE_TEST_CURRENCY || "ZAR"}
          onReady={() => setReady(true)}
          onChange={() => {}}
        />
        <button type="submit" style={{ marginTop: 12 }} disabled={!ready}>
          Pay
        </button>
      </form>
      {status && <p style={{ color: "green" }}>{status}</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </div>
  );
}

export default App;
