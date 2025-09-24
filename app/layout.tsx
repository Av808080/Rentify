import Navbar from "@/components/navbar";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { getAuth } from "@/lib/getAuth";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getAuth()

  return (
    <html lang="fa" dir="rtl">
      <body className="font-vazirmatn max-w-[1600px] mx-auto lg:px-12 md:px-8 px-4 " cz-shortcut-listen="true">
        <Navbar isLoggedIn={!!user?.phone} />
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
