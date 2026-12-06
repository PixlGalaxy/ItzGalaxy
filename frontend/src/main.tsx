import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// Typefaces of the Lynx panel, used by the .lynx-site pages. Only the @font-face rules are
// bundled; a browser fetches the woff2 itself only on a page that actually asks for them.
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
