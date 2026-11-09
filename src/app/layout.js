import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/home/Navbar";
import Footer from "../components/home/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
