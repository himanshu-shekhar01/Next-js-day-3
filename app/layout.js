import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FOoter from "@/components/FOoter";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Facebook - Connect with world",
  description: "This is fb and we connect with world by using it",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar/>
        <div className="container mx-auto min-h-[84vh]"></div>
        {children}
        <FOoter/>
        </body>
    </html>
  );
}
