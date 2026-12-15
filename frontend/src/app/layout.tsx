import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InteractiveQwizer — interactive quiz studio",
  description: "Turn your quiz JSON into an interactive quiz.",
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    title: "InteractiveQwizer — interactive quiz studio",
    description: "Turn your quiz JSON into an interactive quiz.",
    images: [{ url: "/interactiveqwizer-logomain.png", width: 1536, height: 1024, alt: "InteractiveQwizer logo" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
