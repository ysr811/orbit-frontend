import Client from "@/features/materials/components/Client";

export const metadata = {
  title: "الملازم والملخصات | Orbit Platform",
  description:
    "جميع الملازم والملخصات الدراسية الأكاديمية لطلاب كلية الحاسبات وتقنية المعلومات في مكان واحد",
};

export default function MaterialsPage() {
  return (
    <>
      <h1 className="sr-only">الملازم والملخصات الدراسية</h1>
      <Client />
    </>
  );
}
