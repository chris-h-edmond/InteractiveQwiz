import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InteractiveQwizer — interactive quiz studio",
  description: "Turn your quiz JSON into an interactive quiz.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
