import "./globals.css";

export const metadata = {
  title: "Product Card App",
  description: "Next.js + Tailwind CSS 4",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}
