import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Workshop",
  description: "Next.js App Router base structure",
};

/**
 * Root layout – wraps all routes.
 * Add shared UI here: header, footer, nav.
 * Design system: wrap with a ThemeProvider or design-token context when ready.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} min-h-screen`}>
        <CartProvider>
          <ToastProvider>
            <main className="app-shell-main">{children}</main>
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}
