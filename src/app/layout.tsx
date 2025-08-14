import "./globals.css";
import { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter } from "next/font/google";
import Header from "@/components/nav/header";
import Footer from "@/components/nav/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Mazlum Alp Serbest Portfolio",
    description: "A website for Mazlum Alp Serbest's portfolio",
    icons: {
        icon: "/favicon.ico",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <Analytics />
            <SpeedInsights />
            <body className={inter.className}>
                <div className="flex flex-col min-h-screen place-items-center gap-4 px-4">
                    <Header />
                    {children}
                    <Footer />
                </div>
            </body>
        </html>
    );
}
