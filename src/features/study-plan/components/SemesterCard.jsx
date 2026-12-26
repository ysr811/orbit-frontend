"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function SemesterCard({ semester }) {
  const scrollRef = useRef(null);
  const tableRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const container = scrollRef.current;
    const table = tableRef.current;
    if (!container || !table) return;

    // Use bounding boxes to avoid cross-browser RTL scrollLeft sign differences.
    const containerRect = container.getBoundingClientRect();
    const tableRect = table.getBoundingClientRect();
    setCanScrollLeft(containerRect.left - tableRect.left > 2);
    setCanScrollRight(tableRect.right - containerRect.right > 2);
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    const table = tableRef.current;
    if (!container || !table) return;

    updateScrollState();

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(container);
    observer.observe(table);

    return () => observer.disconnect();
  }, [updateScrollState]);

  return (
    <Card
      padding="none"
      className="gap-0 rounded-2xl bg-white dark:bg-card border-white dark:border-border overflow-hidden"
    >
      <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-border/60 flex items-center gap-2.5">
        <span className="size-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <GraduationCap className="size-5" strokeWidth={2} aria-hidden="true" />
        </span>
        <h2 className="text-base sm:text-lg font-extrabold text-foreground leading-snug">
          {semester.title}
        </h2>
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="w-full overflow-x-auto"
        >
          <table
            ref={tableRef}
            className="w-full text-sm text-start border-collapse"
          >
            <thead className="bg-[#F8FAFC] dark:bg-muted/40 text-xs font-bold text-muted-foreground border-b border-slate-100 dark:border-border/60">
              <tr>
                <th scope="col" className="w-12 p-3.5 text-center">
                  #
                </th>
                <th scope="col" className="w-36 p-3.5 text-start whitespace-nowrap">
                  رقم ورمز المقرر
                </th>
                <th scope="col" className="p-3.5 text-start min-w-48">
                  اسم المقرر
                </th>
                <th scope="col" className="w-20 p-3.5 text-center whitespace-nowrap">
                  نظري
                </th>
                <th scope="col" className="w-20 p-3.5 text-center whitespace-nowrap">
                  عملي
                </th>
                <th scope="col" className="w-28 p-3.5 text-center whitespace-nowrap">
                  ساعة معتمدة
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-border/50">
              {semester.courses.map((course) => (
                <tr
                  key={`${semester.id}-${course.code}`}
                  className="hover:bg-[#F8FAFC] dark:hover:bg-muted/40 transition-colors"
                >
                  <td className="p-3.5 text-center text-muted-foreground font-medium">
                    {course.index}
                  </td>
                  <td className="p-3.5 text-start whitespace-nowrap">
                    <Badge size="sm" className="bg-primary/10 text-primary font-bold">
                      {course.code}
                    </Badge>
                  </td>
                  <td className="p-3.5 text-start font-bold text-foreground">
                    {course.name}
                  </td>
                  <td className="p-3.5 text-center text-muted-foreground font-medium">
                    {course.theory}
                  </td>
                  <td className="p-3.5 text-center text-muted-foreground font-medium">
                    {course.practical}
                  </td>
                  <td className="p-3.5 text-center font-extrabold text-foreground">
                    {course.credits}
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot className="bg-[#F8FAFC]/70 dark:bg-muted/30 border-t border-slate-100 dark:border-border/60 text-xs sm:text-sm font-bold text-foreground">
              <tr>
                <td colSpan={3} className="p-3.5 text-start">
                  المجموع الفصلي
                </td>
                <td className="p-3.5 text-center text-muted-foreground">
                  {semester.totalTheory}
                </td>
                <td className="p-3.5 text-center text-muted-foreground">
                  {semester.totalPractical}
                </td>
                <td className="p-3.5 text-center text-primary">
                  {semester.totalCredits}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white via-white/85 to-transparent dark:from-card dark:via-card/85 transition-opacity duration-200",
            canScrollLeft ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white via-white/80 to-transparent dark:from-card dark:via-card/80 transition-opacity duration-200",
            canScrollRight ? "opacity-100" : "opacity-0"
          )}
        />
      </div>
    </Card>
  );
}
