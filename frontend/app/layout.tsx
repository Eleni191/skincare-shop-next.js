import Footer from "@/components/Footer";
import "./globals.css";
import Navbar from "@/components/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <title>Skinova</title>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}