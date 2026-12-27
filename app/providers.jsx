"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider, useTheme } from "next-themes";

const darkAppearance = {
  variables: {
    colorBackground: "#111827",
    colorText: "#f3f4f6",
    colorTextSecondary: "#cbd5e1",
    colorInputBackground: "#1f2937",
    colorInputText: "#f3f4f6",
    colorNeutral: "#ffffff",
  },
};

function ThemedClerk({ children }) {
  const { resolvedTheme } = useTheme();

  return (
    <ClerkProvider appearance={resolvedTheme === "dark" ? darkAppearance : undefined}>
      {children}
    </ClerkProvider>
  );
}

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <ThemedClerk>{children}</ThemedClerk>
    </ThemeProvider>
  );
}
