import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
// import { ReactNode } from 'react';
import "../styles/globals.css";


export default function RootLayoud({ 
  children,
 }:Readonly<{
  children: React.ReactNode;
 }>)  {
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



