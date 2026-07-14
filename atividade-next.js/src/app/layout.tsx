import type { Metadata } from "next";
import "@/styles/globals.css"
import Header from "./componentes/Header";
import Footer from "./componentes/Footer";
export const metadata: Metadata = {
  title: "NexaBlog",
  description: "Blog sobre tecnologia, programação e desenvolvimento web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <Header></Header>
        {children}
        <Footer></Footer>
      </body>
    </html>
  );
}
