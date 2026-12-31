import Link from "next/link";
import Image from "next/image";
import { ArrowUpLeft, Heart } from "lucide-react";
import {
  participatingBatches,
  individualContributors,
} from "@/data/contributors";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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

function splitNameAndRole(rawName) {
  const parts = String(rawName || "")
    .split(" - ")
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length < 2) {
    return { displayName: parts[0] || "", role: "" };
  }
  return {
    displayName: parts[0],
    role: parts.slice(1).join(" - "),
  };
}

export default function ContributorsView() {
  return (
    <div className="flex flex-col gap-8 sm:gap-10 w-full font-cairo">
      <div className="flex flex-col gap-2.5">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
          المساهمون
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          شكراً لكل طالب ومندوب ودفعة شاركوا في جمع الملازم وتنظيم المقررات
          وتطوير هذه المبادرة الطلابية؛ منصة أوربيت صُممت منكم ولكم{" "}
          <Heart
            className="inline-block size-4 text-primary fill-primary align-middle"
            aria-hidden="true"
          />
          ، وبعطائكم يستمر أثرها لكل طالب يأتي بعدكم.
        </p>
      </div>

      <section
        aria-labelledby="batches-heading"
        className="flex flex-col gap-4"
      >
        <h2
          id="batches-heading"
          className="text-lg sm:text-xl font-extrabold text-foreground"
        >
          الدفعات المشاركة
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {participatingBatches.map((batch) => {
            const hasLink = Boolean(batch.href);
            return (
              <Card
                key={batch.id}
                interactive={hasLink}
                className="relative flex-row items-center justify-between gap-4 p-5 sm:p-6 bg-card border-border"
              >
                {hasLink && (
                  <a
                    href={batch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={batch.name}
                    className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/35"
                  />
                )}

                <div className="flex items-center gap-4 min-w-0 flex-1 pointer-events-none">
                  <Avatar className="size-14 rounded-xl bg-muted ring-1 ring-input shrink-0">
                    <AvatarImage src={batch.image} alt={batch.name} />
                    <AvatarFallback colorKey={batch.name}>
                      {getInitials(batch.name)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                    <h3 className="text-base font-bold text-foreground truncate">
                      {batch.name}
                    </h3>
                    {batch.subtitle && (
                      <p className="text-xs sm:text-sm text-muted-foreground truncate">
                        {batch.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                {hasLink && (
                  <ArrowUpLeft
                    className="size-4 text-muted-foreground group-hover/card:text-primary transition-colors shrink-0 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </Card>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="team-heading" className="flex flex-col gap-4">
        <h2
          id="team-heading"
          className="text-lg sm:text-xl font-extrabold text-foreground"
        >
          فريق التطوير وتنظيم المقررات
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {individualContributors.map((person) => {
            const hasLink = Boolean(person.href);
            const { displayName, role } = splitNameAndRole(person.name);
            const metaLine = [person.subtitle, role]
              .filter(Boolean)
              .join(" • ");

            return (
              <Card
                key={person.id}
                interactive={hasLink}
                className="relative flex-row items-center justify-between gap-4 p-5 sm:p-6 bg-card border-border"
              >
                {hasLink && (
                  <a
                    href={person.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={person.name}
                    className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/35"
                  />
                )}

                <div className="flex items-center gap-3.5 min-w-0 flex-1 pointer-events-none">
                  <Avatar className="size-12 shrink-0">
                    <AvatarImage src={person.image} alt={person.name} />
                    <AvatarFallback colorKey={person.name}>
                      {getInitials(displayName)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                    <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                      {displayName}
                    </h3>
                    {metaLine && (
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        {metaLine}
                      </span>
                    )}
                  </div>
                </div>

                {hasLink && (
                  <ArrowUpLeft
                    className="size-4 text-muted-foreground group-hover/card:text-primary transition-colors shrink-0 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </Card>
            );
          })}
        </div>
      </section>

      <Card className="relative p-6 sm:p-8 rounded-3xl bg-card border-border max-w-Xl m-auto">
        <div className="relative z-10 flex flex-col items-start gap-5 max-w-xl">
          <div className="flex flex-col items-start gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              ساهم في مساعدة زملائك
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              ارفع ملزمة أو نظّم مقرراً بالتنسيق المعتمد، وسهّل الوصول للمحتوى
              الدراسي على كل طالب يأتي بعدك.
            </p>
          </div>

          <Button
            variant="default"
            size="lg"
            render={<Link href="/decs/delegates-guide" />}
          >
            دليل المساهمين
          </Button>
        </div>

        <Image
          src="/contributors.png"
          alt=""
          aria-hidden="true"
          width={121}
          height={182}
          sizes="(max-width: 640px) 96px, 144px"
          style={{ height: "auto" }}
          className="pointer-events-none select-none absolute bottom-0 left-0 w-24 sm:w-32 lg:w-36"
        />
      </Card>
    </div>
  );
}
