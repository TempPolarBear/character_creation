import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import App from "./App";

const rootElement = document.querySelector<HTMLDivElement>("#react-root");

if (!rootElement) {
    throw new Error("React root element was not found.");
}

createRoot(rootElement).render(
    <StrictMode>
        <App />
    </StrictMode>
);
