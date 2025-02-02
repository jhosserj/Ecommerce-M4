import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
// import { ReactNode } from 'react';
import { Roboto, Nunito } from 'next/font/google';
import "./global.css";
import { Metadata } from 'next';


export const primaryFont = Roboto({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const secondaryFont = Nunito({
  variable: "--font-secondary",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = ({
  title: "My Website",
  description: "ecommerce",
})



export default function RootLayoud({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <html lang='en'>
      <body
        className="antialiased"
        style={{ fontFamily: 'var(--primary-font)' }}
      >
        <nav>
          <Navbar />
        </nav>
        <main>{children}</main>
        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
};



