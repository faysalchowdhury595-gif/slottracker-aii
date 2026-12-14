import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlotTracker AI",
  description: "Track slot sessions, payouts, RTP and volatility."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
