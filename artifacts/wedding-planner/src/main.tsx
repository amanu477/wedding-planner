import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Load Cormorant Garamond from Google Fonts
const link = document.createElement("link");
link.rel = "preconnect";
link.href = "https://fonts.googleapis.com";
document.head.appendChild(link);

const link2 = document.createElement("link");
link2.rel = "preconnect";
link2.href = "https://fonts.gstatic.com";
link2.crossOrigin = "anonymous";
document.head.appendChild(link2);

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&display=swap";
document.head.appendChild(fontLink);

createRoot(document.getElementById("root")!).render(<App />);
