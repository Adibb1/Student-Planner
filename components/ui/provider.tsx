"use client";

import {
  ChakraProvider,
  createSystem,
  defaultConfig,
  defineConfig,
} from "@chakra-ui/react";
import type { ReactNode } from "react";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/components/ui/theme";
import { Toaster } from "@/components/ui/toaster";

// Teal accent, dark by default, Plus Jakarta Sans (loaded in app/layout.tsx).
const config = defineConfig({
  globalCss: {
    body: {
      fontFeatureSettings: '"cv11", "ss01"',
      letterSpacing: "-0.005em",
      WebkitFontSmoothing: "antialiased",
      backgroundImage:
        "radial-gradient(48rem 26rem at 8% -8%, rgba(20,184,166,0.13), transparent 70%), radial-gradient(40rem 24rem at 100% 0%, rgba(99,102,241,0.09), transparent 70%)",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: "fixed",
    },
    html: {
      scrollBehavior: "smooth",
      "@media (prefers-reduced-motion: reduce)": {
        scrollBehavior: "auto",
      },
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: {
          value: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
        },
        body: {
          value: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
        },
      },
    },
  },
});

const system = createSystem(defaultConfig, config);

export function Provider({ children }: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <ThemeProvider>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </ThemeProvider>
    </ChakraProvider>
  );
}
