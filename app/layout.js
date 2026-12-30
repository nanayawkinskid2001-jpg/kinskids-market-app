import "./globals.css";

export const metadata = {
  title: "KINSKID'S Market",
  description: "Buy and sell in Ghana",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}