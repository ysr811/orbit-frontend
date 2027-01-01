import fs from "fs";
import path from "path";

export const docsList = [
  {
    slug: "about-us",
    title: "من نحن؟",
    description:
      "رسالة منصة أوربيت لخدمة طلاب كلية الحاسبات وتقنية المعلومات.",
    lastUpdated: "27 ديسمبر 2026",
    fileName: "about.md",
  },
  {
    slug: "how-it-works",
    title: "كيف تعمل أوربيت؟",
    description:
      "تعرّف على التفضيلات الذكية، تصفية الملازم والاختبارات، والخطة الدراسية.",
    lastUpdated: "27 ديسمبر 2026",
    fileName: "how-it-works.md",
  },
  {
    slug: "delegates-guide",
    title: "دليل المندوبين",
    description:
      "خطوات المساهمة، معايير جودة الملفات، وتصنيف الملازم والاختبارات.",
    lastUpdated: "27 ديسمبر 2026",
    fileName: "delegates-guide.md",
  },
  {
    slug: "indexing-guide",
    title: "تنظيم Google Drive",
    description:
      "هيكل المجلدات المعتمد، الاختصارات المشتركة، والتحديث التلقائي للفهرس.",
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
