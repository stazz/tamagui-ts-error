import { createRoot } from "react-dom/client";
import { Throw } from "throw-expression";

import App from "./App"

createRoot(
  document.querySelector("#root") ?? Throw("Failed to find root element")
).render(
  <App  />
);
