import Footer from "@/components/Footer";
import "./globals.css"; 
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/components/CartContext";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <title>Skinova</title>
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}