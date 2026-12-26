"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { getSemestersByLevel, getStudyPlan } from "@/data/studyplan";
import { Card } from "@/components/ui/card";
import { RadioGroupField } from "@/components/ui/radio-group";
import { DEFAULT_LEVELS, getOrdinalLabel } from "@/lib/academics";
import SemesterCard from "./SemesterCard";

const LEVEL_OPTIONS = [
  { value: "all", label: "الكل" },
  ...DEFAULT_LEVELS.map((lvl) => ({
    value: String(lvl),
    label: getOrdinalLabel(lvl),
  })),
];

export default function StudyPlanClient({ major = "cs" }) {
  const [selectedLevel, setSelectedLevel] = useState("all");

  const plan = useMemo(() => getStudyPlan(major), [major]);
  const semesters = useMemo(
    () => getSemestersByLevel(selectedLevel, major),
    [selectedLevel, major]
  );

  if (!plan) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-8 w-full font-cairo">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
            {plan.departmentTitle}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground">
            <span>مدة الدراسة: {plan.durationText}</span>
            <span aria-hidden="true">•</span>
            <span>{plan.totalCourses} مقرراً</span>
            <span aria-hidden="true">•</span>
            <span>{plan.totalCredits} ساعة معتمدة</span>
          </div>
        </div>

        <Card className="p-4 rounded-2xl bg-yellow-50 flex-row items-center gap-3">
          <Info
            className="size-5 text-yellow-500 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {plan.note}
          </p>
        </Card>
      </div>

      <RadioGroupField
        label="المستوى الدراسي"
        value={selectedLevel}
        onChange={setSelectedLevel}
        options={LEVEL_OPTIONS}
        className="w-full sm:max-w-md"
      />

      <div className="flex flex-col gap-6">
        {semesters.map((semester) => (
          <SemesterCard key={semester.id} semester={semester} />
        ))}
      </div>
    </div>
  );
}
