import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kavy Meet | Video Meet App by Kavy Soni",
  description: "A responsive video meeting app created by Kavy Soni with lobby, camera preview, and live meeting room."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
