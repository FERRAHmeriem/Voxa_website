import { DM_Sans } from "next/font/google";
import { Roboto_Serif } from "next/font/google";

import "./globals.css";
import Footer from "@/components/footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ['400','500','600', '700'] 
});
const roboto_Serif = Roboto_Serif({
  subsets: ["latin"],
  weight: ['400','500','600', '700'] 
});

export const metadata = {
  title: "Voxaa Website",
  description: "Your Voice AI Assistant",
  icons: {
    icon: '/darkLogo.ico', 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
        <Footer/>
      </body>
    </html>
  );
}
