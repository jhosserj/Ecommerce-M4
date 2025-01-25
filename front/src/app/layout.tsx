import type { Metadata } from "next";
import { Roboto, Nunito } from "next/font/google";
import "../styles/globals.css";


const primaryFont = Roboto({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["400", "700"]
});

const secondaryFont = Nunito({
  variable: "--font-seco",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stored",
  description: "ecommerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${primaryFont.variable} ${secondaryFont.variable} antialiased`}
      >
        <nav>Navbar</nav>
        <main>{children}</main>
        <footer>Footer</footer>
        
      </body>
    </html>
  );
}
