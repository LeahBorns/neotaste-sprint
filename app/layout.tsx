import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NeoTaste",
  description: "Social discovery for restaurants",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full`}>
      <body className="h-full bg-[#e8e8e8] flex justify-center items-start lg:items-center lg:min-h-screen">
        <div className="w-full max-w-[390px] h-screen lg:h-[844px] lg:rounded-[44px] overflow-hidden shadow-none lg:shadow-2xl bg-[#fefefe] flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
