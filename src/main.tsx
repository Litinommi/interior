import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// HashRouter avoids GitHub Pages' lack of server-side rewrites for a static SPA
// (direct/refreshed links to sub-routes would 404 with BrowserRouter there).
// Switch back to BrowserRouter when moving to a host with proper SPA rewrites
// (Vercel/Netlify/Cloudflare Pages all support this natively) for clean URLs.
import { HashRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </HelmetProvider>
  </StrictMode>,
);
