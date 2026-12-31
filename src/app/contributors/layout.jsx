import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/features/home/components/Footer";

export default function ContributorsLayout({ children }) {
  return (
    <div dir="rtl" className="min-h-screen flex flex-col font-cairo">
      <Suspense fallback={<div className="h-16 sm:h-20" aria-hidden="true" />}>
        <Header />
      </Suspense>

      <main className="flex-1 w-full py-6 sm:py-10">{children}</main>

      <div className="w-full pb-6 sm:pb-10 lg:pb-12">
        <Footer />
      </div>
    </div>
  );
}
