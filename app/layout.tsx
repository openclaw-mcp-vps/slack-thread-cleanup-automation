import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThreadSweep – Auto-archive dead Slack threads",
  description: "Automatically archive or delete Slack threads that haven't had activity for a configurable period. Keep your workspace clean and focused."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4d43864d-4f3b-499a-9eb3-4852a2f4d779"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
