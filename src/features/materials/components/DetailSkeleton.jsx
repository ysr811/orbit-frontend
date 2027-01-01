import Link from "next/link";
import { ArrowRight, Download, ExternalLink, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollLock from "@/components/shared/ScrollLock";

export default function MaterialDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="جاري تحميل تفاصيل الملزمة..."
      data-lenis-prevent=""
      className="w-full flex flex-col gap-2.5 font-cairo"
    >
      <ScrollLock />
      <span className="sr-only">جاري تحميل تفاصيل الملزمة...</span>

      <div className="flex flex-wrap items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-4">
        <div className="md:justify-self-start">
          <Button
            variant="ghost"
            icon={<ArrowRight />}
            render={<Link href="/materials" />}
          >
            العودة للملازم
          </Button>
        </div>

        <div className="flex min-w-0 items-center justify-center gap-1.5 sm:gap-2 md:justify-self-center">
          <div
            className="hidden md:block h-5 w-48 rounded-md bg-muted skeleton-shimmer"
            aria-hidden="true"
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled
            aria-label="تفاصيل الملزمة"
          >
            <Info />
          </Button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 md:justify-self-end">
          <Button
            type="button"
            variant="ghost"
            icon={<ExternalLink />}
            disabled
          >
            عرض على درايف
          </Button>

          <Button
            type="button"
            variant="default"
            icon={<Download />}
            disabled
          >
            تحميل
          </Button>
        </div>
      </div>

      <div
        className="w-full h-[calc(100dvh-8.5rem)] sm:h-[calc(100dvh-9.5rem)] min-h-[480px] rounded-2xl bg-muted/50 skeleton-shimmer"
        aria-hidden="true"
      />
    </div>
  );
}
