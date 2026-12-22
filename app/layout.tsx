import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "RECOVER · Inteligencia comercial",
  description: "RECOVER identifica oportunidades comerciales olvidadas y mejora el seguimiento de presupuestos.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
