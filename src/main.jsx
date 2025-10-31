import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "@chargebee/chargebee-js-react-wrapper";
import "./index.css";
import App from "./App.jsx";

function ChargebeeRoot() {
  const [cb, setCb] = useState(null);

  useEffect(() => {
    let mounted = true;
    const site = import.meta.env.VITE_CHARGEBEE_SITE;
    const publishableKey = import.meta.env.VITE_CHARGEBEE_PUBLISHABLE_KEY;
    // const domain = import.meta.env.VITE_CHARGEBEE_DOMAIN;

    function tryInit() {
      if (window.Chargebee && site && publishableKey) {
        const instance = window.Chargebee.init({
          site,
          publishableKey,
          // domain,
        });
        if (mounted) setCb(instance);
      } else {
        setTimeout(tryInit, 50);
      }
    }

    tryInit();
    return () => {
      mounted = false;
    };
  }, []);

  if (!cb)
    return <div style={{ padding: 16 }}>Loading payment components…</div>;
  return (
    <Provider cbInstance={cb}>
      <App />
    </Provider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChargebeeRoot />
  </StrictMode>
);
