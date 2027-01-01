import fs from "fs";
import path from "path";

export const docsList = [
  {
    slug: "about-us",
    title: "من نحن؟",
    description:
      "تعرّف على رسالة منصة أوربيت وأقسامها الرئيسية لخدمة طلاب كلية الحاسبات وتقنية المعلومات بجامعة حضرموت.",
    lastUpdated: "27 ديسمبر 2026",
    fileName: "about.md",
  },
  {
    slug: "how-it-works",
    title: "كيف تعمل منصة أوربيت؟",
    description:
      "دليل شامل لمميزات المنصة: التفضيلات الذكية، تصفية الملازم والاختبارات، الخطة الدراسية، والبنية السحابية الآمنة.",
    lastUpdated: "27 ديسمبر 2026",
    fileName: "how-it-works.md",
  },
  {
    slug: "delegates-guide",
    title: "دليل مندوبي الدفعات",
    description:
      "خطوات المساهمة، معايير جودة الملفات، قواعد التسمية الموحدة، وتصنيف الملازم ونماذج الاختبارات.",
    lastUpdated: "27 ديسمبر 2026",
    fileName: "delegates-guide.md",
  },
  {
    slug: "indexing-guide",
    title: "دليل فهرسة وتنظيم Google Drive",
    description:
      "شرح هيكل المجلدات المعتمد، مجلد الاختبارات الفرعي، اختصارات المواد المشتركة، وآلية التحديث التلقائي للفهرس.",
    lastUpdated: "27 ديسمبر 2026",
    fileName: "indexing-guide.md",
  },
];

export function getDocBySlug(slug) {
  return docsList.find((item) => item.slug === slug);
}

export function getAdjacentDocs(slug) {
  const index = docsList.findIndex((item) => item.slug === slug);
  if (index === -1) return { prevDoc: null, nextDoc: null };

  return {
    prevDoc: index > 0 ? docsList[index - 1] : null,
    nextDoc: index < docsList.length - 1 ? docsList[index + 1] : null,
  };
}

export function getDocContent(fileName) {
  try {
    const filePath = path.join(process.cwd(), "src/content/docs", fileName);
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return null;
  }
}
