"use client";

import Link from "next/link";
import Image from "next/image";
import {
  participatingBatches,
  individualContributors,
} from "@/data/contributors";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/avatar";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

function getInitials(name) {
  const words = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return Array.from(words[0]).slice(0, 2).join("");
  return words
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join(" ");
}

function AvatarStripItem({
  item,
  avatarClassName,
  triggerClassName = "rounded-full",
  showSubtitle = false,
}) {
  const fullLabel =
    showSubtitle && item.subtitle
      ? `${item.name} — ${item.subtitle}`
      : item.name;
  const fallbackText = item.fallback?.trim() || getInitials(item.name);
  const triggerClass = `inline-flex ${triggerClassName} outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer`;

  const avatarNode = (
    <Avatar className={avatarClassName}>
      <AvatarImage src={item.image} alt={item.name} />
      <AvatarFallback colorKey={item.name}>{fallbackText}</AvatarFallback>
    </Avatar>
  );

  return (
    <Tooltip>
      {item.href ? (
        <TooltipTrigger
          render={
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fullLabel}
            />
          }
          className={triggerClass}
        >
          {avatarNode}
        </TooltipTrigger>
      ) : (
        <TooltipTrigger
          type="button"
          closeOnClick={false}
          aria-label={fullLabel}
          className={triggerClass}
        >
          {avatarNode}
        </TooltipTrigger>
      )}

      <TooltipContent>
        <div className="flex flex-col gap-0.5 text-center">
          <span className="font-bold">{item.name}</span>
          {showSubtitle && item.subtitle && (
            <span className="text-[11px] text-slate-300">{item.subtitle}</span>
          )}
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

function AvatarCountBadge({
  count,
  label,
  avatarClassName,
  triggerClassName = "rounded-full",
}) {
  const triggerClass = `inline-flex ${triggerClassName} outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer`;

  return (
    <Tooltip>
      <TooltipTrigger
        type="button"
        closeOnClick={false}
        aria-label={label}
        className={triggerClass}
      >
        <Avatar className={avatarClassName}>
          <AvatarFallback className="bg-muted text-muted-foreground font-bold">
            <span dir="ltr">+{count}</span>
          </AvatarFallback>
        </Avatar>
      </TooltipTrigger>

      <TooltipContent>
        <span className="font-bold">{label}</span>
      </TooltipContent>
    </Tooltip>
  );
}

const MAX_VISIBLE_BATCHES = 6;
const MAX_VISIBLE_CONTRIBUTORS = 8;

export default function Contributors() {
  const visibleBatches = participatingBatches.slice(0, MAX_VISIBLE_BATCHES);
  const hiddenBatchesCount = participatingBatches.length - visibleBatches.length;

  const visibleContributors = individualContributors.slice(
    0,
    MAX_VISIBLE_CONTRIBUTORS,
  );
  const hiddenContributorsCount =
    individualContributors.length - visibleContributors.length;

  return (
    <section
      aria-labelledby="contributors-heading"
      className="w-full max-w-6xl mx-auto py-4 sm:py-6 flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1.5">
        <h2
          id="contributors-heading"
          className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
        >
          المساهمون
        </h2>
      </div>

      <TooltipProvider delay={100}>
        <Card className="relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-card border-white dark:border-border">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-xs sm:text-sm font-bold text-muted-foreground">
                  الدفعات المشاركة
                </span>

                <AvatarGroup
                  aria-label="الدفعات المشاركة"
                  className="flex-wrap gap-y-3 [&>*:not(:first-child)]:-ms-2 [&_[data-slot=avatar]]:ring-white dark:[&_[data-slot=avatar]]:ring-card"
                >
                  {visibleBatches.map((batch) => (
                    <AvatarStripItem
                      key={batch.id}
                      item={batch}
                      showSubtitle
                      triggerClassName="rounded-xl"
                      avatarClassName="size-14 md:size-13 rounded-xl bg-white dark:bg-card"
                    />
                  ))}
                  {hiddenBatchesCount > 0 && (
                    <AvatarCountBadge
                      count={hiddenBatchesCount}
                      label={`+${hiddenBatchesCount} دفعات أخرى (الإجمالي ${participatingBatches.length})`}
                      triggerClassName="rounded-xl"
                      avatarClassName="size-14 md:size-13 rounded-xl bg-white dark:bg-card"
                    />
                  )}
                </AvatarGroup>
              </div>

              <div className="pt-5 border-t border-slate-100 dark:border-border/60 flex flex-col gap-3">
                <span className="text-xs sm:text-sm font-bold text-muted-foreground">
                  فريق التطوير وتنظيم المقررات
                </span>

                <AvatarGroup
                  aria-label="فريق المساهمين"
                  className="flex-wrap gap-y-3 [&>*:not(:first-child)]:-ms-2 [&_[data-slot=avatar]]:ring-white dark:[&_[data-slot=avatar]]:ring-card"
                >
                  {visibleContributors.map((person) => (
                    <AvatarStripItem
                      key={person.id}
                      item={person}
                      showSubtitle
                      avatarClassName="size-12 md:size-11"
                    />
                  ))}
                  {hiddenContributorsCount > 0 && (
                    <AvatarCountBadge
                      count={hiddenContributorsCount}
                      label={`+${hiddenContributorsCount} مساهمين آخرين (الإجمالي ${individualContributors.length})`}
                      triggerClassName="rounded-full"
                      avatarClassName="size-12 md:size-11 bg-white dark:bg-card"
                    />
                  )}
                </AvatarGroup>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-6 items-start text-start pt-6 border-t border-slate-100 dark:border-border/60 lg:pt-0 lg:border-t-0 lg:border-s lg:ps-10">
              <div className="flex flex-col items-start gap-2.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  ساهم في مساعدة زملائك
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  ارفع ملزمة أو نظّم مقرراً بالتنسيق المعتمد، وسهّل الوصول
                  للمحتوى الدراسي على كل طالب يأتي بعدك.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="default"
                  size="lg"
                  render={<Link href="/decs/delegates-guide" />}
                >
                  ساهم الان
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  render={<Link href="/contributors" />}
                >
                  المساهمين
                </Button>
              </div>
            </div>
          </div>

          <Image
            src="/contributors.png"
            alt=""
            aria-hidden="true"
            width={121}
            height={182}
            sizes="(max-width: 640px) 112px, 160px"
            style={{ height: "auto" }}
            className="pointer-events-none select-none absolute bottom-0 left-0 w-28 sm:w-36 lg:w-40"
          />
        </Card>
      </TooltipProvider>
    </section>
  );
}
