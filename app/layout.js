import "./globals.css";

export const metadata = {
  title: "Discord-Clone ",
  description: "Next.js + Tailwind Setup",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Tailwind CSS CDN */}
        <link
          href="https://cdn.jsdelivr.net/npm/tailwindcss@latest/dist/tailwind.min.css"
          rel="stylesheet"
        />
        {/* Custom CSS */}
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body className="text-white">{children}</body>
    </html>
  );
}
