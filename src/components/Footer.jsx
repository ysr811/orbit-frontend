import Link from "next/link";
import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const FEEDBACK_FORM_URL = "https://forms.gle/RFEFK1wFtHsDHyJf9";

const PRIMARY_LINKS = [
  { label: "الرئيسية", href: "/" },
  { label: "الملازم", href: "/materials" },
  { label: "الخطة الدراسية", href: "/study-plan" },
  { label: "المقالات", href: "/decs" },
];

const COMMUNITY_LINKS = [
  { label: "من نحن", href: "/decs/about-us" },
  { label: "المساهمون", href: "/contributors" },
  { label: "دليل المندوبين", href: "/decs/delegates-guide" },
];

export default function Footer() {
  return (
    <footer className="w-full max-w-6xl mx-auto pt-8 sm:pt-10 flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="md:col-span-4 flex flex-col items-start gap-3">
          <Link
            href="/"
            className="inline-flex w-fit items-center rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
          >
            <Image
              src="/logo/dark-rtl.svg"
              alt="Orbit Platform"
              width={120}
              height={36}
              className="h-7 w-auto object-contain"
            />
          </Link>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xs">
            بوابة طلاب كلية الحاسبات وتقنية المعلومات.
          </p>
        </div>

        <nav
          aria-label="روابط سريعة"
          className="md:col-span-4 grid grid-cols-2 gap-6"
        >
          <div className="flex flex-col gap-3">
            <ul className="flex flex-col gap-1.5">
              {PRIMARY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-9 md:min-h-8 w-fit rounded-md text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <ul className="flex flex-col gap-1.5">
              {COMMUNITY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-9 md:min-h-8 w-fit rounded-md text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="md:col-span-4 flex flex-col items-start justify-between gap-4 h-full">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xs sm:text-sm font-bold text-foreground">
              لديك أي ملاحظة أو مشكلة؟
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              أعطنا خبر بأي اقتراح أو خطأ تواجهه لمساعدتنا في تحسين المنصة.
            </p>
          </div>

          <Button
            variant="default"
            size="default"
            className="w-fit"
            render={
              <a
                href={FEEDBACK_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            أعطنا خبر
            <ArrowUpLeft aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="pt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>كل الحقوق محفوظة لمنصة اوربيت</span>
        <span>
          المطور والمصمم{" "}
          <a
            href="https://www.instagram.com/ysr811_/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground hover:text-primary transition-colors underline-offset-4 hover:underline rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
          >
            Yasser Tareq
          </a>
        </span>
      </div>
    </footer>
  );
}
