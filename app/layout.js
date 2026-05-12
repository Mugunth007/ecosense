import "./globals.css";

export const metadata = {
  title: "EcoSense — Sustainable Decision Engine",
  description:
    "A real-time AI-powered decision companion that helps you make smarter, more sustainable choices for commuting, food, and shopping — with actionable insights at the moment of decision.",
  keywords: [
    "sustainability",
    "decision engine",
    "carbon footprint",
    "eco-friendly",
    "green choices",
  ],
  openGraph: {
    title: "EcoSense — Sustainable Decision Engine",
    description:
      "Make smarter, greener decisions in real time. Compare your choices, see the impact, act sustainably.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
