import Client from "@/features/study-plan/components/Client";

export const metadata = {
  title: "الخطة الدراسية | Orbit Platform",
  description:
    "الخطة الدراسية الكاملة لقسم علوم الحاسوب في كلية الحاسبات وتقنية المعلومات موزعة على ثمانية فصول دراسية.",
};

export default function StudyPlanPage() {
  return (
    <div className="w-full max-w-5xl mx-auto font-cairo">
      <Client major="cs" />
    </div>
  );
}
