import type { Metadata } from "next";
import "./globals.css";
import VisitTracker from "@/components/VisitTracker";
export const metadata: Metadata = {
 title: "FRAME BY NAIVED — Every Frame Tells a Story",
 description: "Luxury wedding photography and cinematography. Turning fleeting moments into forever memories.",
 icons: { icon: "/frame-by-naived-logo.png" },
 openGraph: { title: "FRAME BY NAIVED", description: "Every Frame Tells a Story.", type: "website" }
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><VisitTracker/>{children}</body></html>;
}
