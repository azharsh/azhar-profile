import "./globals.css";

export const metadata = {
  title: "Azhar S",
  description: "Azhar S Profile",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
