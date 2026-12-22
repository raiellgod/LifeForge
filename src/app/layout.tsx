import type { Metadata } from "next";
import type { ReactNode } from "react";

import ForgeSignature from "./forge-signature";
import "./globals.css";

export const metadata: Metadata = {
  title: "LifeForge",
  description:
    "Organização pessoal, atividades físicas e autocuidado.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <ForgeSignature />
      </body>
    </html>
  );
}
