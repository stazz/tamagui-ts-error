import { StrictMode } from "react";
import { TamaguiProvider } from "tamagui";

export default function App() {
  return (
    <StrictMode>
      <TamaguiProvider defaultTheme="dark">
          Hello
      </TamaguiProvider>
    </StrictMode>
  );
}
