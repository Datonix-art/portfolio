import type { Metadata } from "next";
import './globals.css'

export const metadata: Metadata = {
  title: "Davit Lezhava — Portfolio",
  description: "Full Stack Web Developer, AI Engineer & Penetration Tester",
  metadataBase: new URL("https://lezhava.dev"),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
