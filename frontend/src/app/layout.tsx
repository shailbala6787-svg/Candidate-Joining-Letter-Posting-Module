import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Joining Letter Generator",
  description: "Modern Government-style Joining Letter Generation System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/login";

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token && !isLoginPage) {
      router.push("/login");
    }
  }, [isLoginPage, router]);

  if (isLoginPage) {
    return (
      <html lang="hi">
        <body className={inter.className}>{children}</body>
      </html>
    );
  }

  return (
    <html lang="hi">
      <body className={inter.className}>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-64 min-h-screen bg-slate-50">
            <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <span className="text-gov-blue font-bold text-lg">नियुक्ति पत्र जनरेटर</span>
                <span className="bg-gov-saffron/10 text-gov-saffron px-2 py-0.5 rounded text-xs font-bold uppercase">AI Powered</span>
              </div>
              <div className="flex items-center gap-4 text-slate-600">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-semibold">अधिकारी पोर्टल</span>
                  <span className="text-xs">recruitment.admin@gov.in</span>
                </div>
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-gov-blue border-2 border-gov-blue/20">
                  AD
                </div>
              </div>
            </header>
            <div className="p-8">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
