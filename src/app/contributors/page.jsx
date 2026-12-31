import View from "@/features/contributors/components/View";

export const metadata = {
  title: "المساهمون | Orbit Platform",
  description:
    "قائمة الدفعات المشاركة وفريق التطوير وتنظيم المقررات في منصة أوربيت لكلية الحاسبات وتقنية المعلومات.",
};

export default function ContributorsPage() {
  return (
    <div className="w-full max-w-5xl mx-auto font-cairo">
      <View />
    </div>
  );
}
