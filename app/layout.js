export const metadata = {
  title: "MosaicMind — MVP",
  description: "Dynamic, AI-inspired personality mosaic (prototype)"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
