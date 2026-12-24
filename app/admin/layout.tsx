import type { Metadata } from "next";
import AdminTabs from "@/components/payments/AdminTabs";
import "@/components/payments/pay.css";

// Small admin panel moved from dmdgold.com: purchases and customers from the shared database.
// Protected by proxy.ts (browser sign-in with ADMIN_USERNAME / ADMIN_PASSWORD).

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="mv-admin">
      <div className="mv-wrap">
        <div className="mv-eyebrow">Metavoq admin</div>
        <AdminTabs />
        {children}
      </div>
    </section>
  );
}
