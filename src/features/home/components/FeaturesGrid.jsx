"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    id: "curriculum-in-pocket",
    title: "كل منهجك الجامعي في جيبك",
    description:
      "بوابة أكاديمية موحّدة لطلاب كلية الحاسبات وتقنية المعلومات تجمع مقرراتك في مكان واحد وتغنيك عن التشتت في مجموعات الدردشة.",
    image: "/features/features-3.jpeg",
    imageAlt: "هاتف في جيب الطالب يعرض عبارة كل المنهج في جيبك لمنصة أوربيت",
  },
  {
    id: "smart-filtering",
    title: "فلترة دقيقة وعرض مرن يناسب مذاكرتك",
    description:
      "ابحث باسم الملزمة أو الدكتور وصفِّ النتائج حسب تخصصك ومستواك وفصلك الدراسي، مع حرية التبديل بين عرض البطاقات أو القائمة.",
    image: "/features/features-2.jpeg",
    imageAlt: "تصفية المقررات وعرض المحاضرات مرتبة في قائمة مدمجة مع شريط البحث",
  },
  {
    id: "instant-download",
    title: "وصول فوري وتحميل مباشر بدون تسجيل",
    description:
      "افتح المنصة وحمّل محاضراتك مباشرة بضغطة زر واحدة، دون الحاجة لإنشاء حساب أو البحث في الروابط المؤقتة.",
    image: "/features/features-1.jpeg",
    imageAlt: "واجهة الملازم بعرض البطاقات على الجوال مع زر التحميل المباشر لكل محاضرة",
  },
];

const AUTO_ROTATE_MS = 5000;

export default function FeaturesGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURES.length);
    }, AUTO_ROTATE_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, isPaused]);

  return (
    <section
      aria-labelledby="platform-capabilities-heading"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setIsPaused(false);
      }}
      className="w-full max-w-6xl mx-auto py-4 sm:py-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-center">
        <div className="md:col-span-6 lg:col-span-6 flex flex-col gap-6 sm:gap-8">
          <h2
            id="platform-capabilities-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight leading-[1.3]"
          >
            لماذا منصة اوربيت ؟
          </h2>

          <div className="flex flex-col gap-3">
            {FEATURES.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <Card
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  aria-controls={`feature-panel-${item.id}`}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                  className={cn(
                    "gap-0 cursor-pointer select-none outline-none transition-all duration-200 border-3 focus-visible:border-ring",
                    "bg-white border-white hover:bg-gray-100",
                  )}
                >
                  <h3
                    className={cn(
                      "text-base sm:text-lg font-bold leading-snug transition-colors duration-200",
                      isActive
                        ? "text-foreground"
                        : "text-foreground/80 group-hover/card:text-foreground",
                    )}
                  >
                    {item.title}
                  </h3>

                  <div
                    id={`feature-panel-${item.id}`}
                    aria-hidden={!isActive}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out",
                      isActive
                        ? "grid-rows-[1fr] opacity-100 mt-2"
                        : "grid-rows-[0fr] opacity-0 mt-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-6 lg:col-span-6 w-full max-w-md md:max-w-none mx-auto">
          <Card padding="none">
            <div className="relative w-full aspect-[1536/1716] rounded-2xl overflow-hidden">
              {FEATURES.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <Image
                    key={item.id}
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 50vw, 560px"
                    className={cn(
                      "object-cover transition-all duration-300 ease-out",
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[1.02] pointer-events-none",
                    )}
                  />
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
