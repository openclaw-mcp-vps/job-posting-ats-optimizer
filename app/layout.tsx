import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATS Job Post Optimizer – Get More Qualified Applicants",
  description: "Analyze and optimize your job descriptions for ATS keyword matching. Increase qualified candidate matches with AI-powered suggestions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cbb55fe2-bb84-403e-8775-d219ded1583d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
