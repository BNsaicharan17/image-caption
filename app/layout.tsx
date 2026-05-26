import "./globals.css";

export const metadata = {
  title: "VisionGPT",
  description: "AI Image Caption Analyzer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
