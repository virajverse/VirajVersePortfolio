import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Admin Studio | VirajVerse Portfolio",
  robots: { index: false, follow: false },
};

// Clean Light Theme SaaS layout dedicated strictly to /admin
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 min-h-screen antialiased" style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
