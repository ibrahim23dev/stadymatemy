import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/provider";
export const metadata: Metadata = { title: { default: "StudyMate — Your global education journey", template: "%s | StudyMate" }, description: "Find your place at the world’s universities. Explore study opportunities, compare courses and plan your next chapter with StudyMate.", openGraph: { title: "StudyMate", description: "Your global education journey starts here.", type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><AppProvider>{children}</AppProvider></body></html>; }
