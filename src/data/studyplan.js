/**
 * Structured study plan data and query helpers.
 * Totals are computed dynamically so course edits never leave stale counts.
 */

export const STUDY_PLANS = {
  cs: {
    major: "cs",
    departmentTitle: "قسم علوم الحاسوب",
    durationText: "ثمانية فصول دراسية",
    note: 'تم تجهيز المقررات الدراسية بالترميز "عال" والذي يدل على قسم علوم الحاسوب. تتوفر الخطة الدراسية حالياً لقسم علوم الحاسوب (CS) فقط ولا تتوفر لقسم تقنية المعلومات (IT).',
    source: "https://coders-9.github.io/CSHUB/studyplan.html",
    semesters: [
      {
        id: "cs-1-1",
        level: 1,
        semester: 1,
        title: "المستوى الأول - الترم الأول",
        courses: [
          { index: 1, code: "عرب 111", name: "اللغة العربية ١", theory: 2, practical: 0, credits: 2 },
          { index: 2, code: "نجل 112", name: "اللغة الإنجليزية ١", theory: 2, practical: 0, credits: 2 },
          { index: 3, code: "سلم 113", name: "الثقافة الإسلامية ١", theory: 2, practical: 0, credits: 2 },
          { index: 4, code: "عال 114", name: "مهارات الحاسوب", theory: 2, practical: 1, credits: 3 },
          { index: 5, code: "ريض 115", name: "حساب التفاضل", theory: 3, practical: 0, credits: 3 },
          { index: 6, code: "عال 116", name: "هياكل متقطعة", theory: 3, practical: 0, credits: 3 },
          { index: 7, code: "عال 117", name: "برمجة الحاسب ١", theory: 2, practical: 2, credits: 4 },
        ],
      },
      {
        id: "cs-1-2",
        level: 1,
        semester: 2,
        title: "المستوى الأول - الترم الثاني",
        courses: [
          { index: 1, code: "عرب 121", name: "اللغة العربية ٢", theory: 2, practical: 0, credits: 2 },
          { index: 2, code: "نجل 122", name: "اللغة الإنجليزية ٢", theory: 3, practical: 0, credits: 2 },
          { index: 3, code: "سلم 123", name: "الثقافة الإسلامية ٢", theory: 2, practical: 0, credits: 2 },
          { index: 4, code: "عال 124", name: "أساسيات علوم الحاسب", theory: 2, practical: 0, credits: 2 },
          { index: 5, code: "ريض 125", name: "حساب التكامل", theory: 3, practical: 0, credits: 3 },
          { index: 6, code: "عال 126", name: "فيزياء عامة", theory: 2, practical: 2, credits: 4 },
          { index: 7, code: "عال 127", name: "برمجة الحاسب ٢", theory: 2, practical: 2, credits: 4 },
        ],
      },
      {
        id: "cs-2-1",
        level: 2,
        semester: 1,
        title: "المستوى الثاني - الترم الأول",
        courses: [
          { index: 1, code: "نجل 213", name: "اللغة الإنجليزية ٣", theory: 2, practical: 0, credits: 2 },
          { index: 2, code: "عال 214", name: "البرمجة الموجهة للكائنات", theory: 2, practical: 2, credits: 4 },
          { index: 3, code: "عال 215", name: "نظرية الحوسبة", theory: 3, practical: 0, credits: 3 },
          { index: 4, code: "ريض 216", name: "مقدمة في الإحصاء والاحتمالات", theory: 3, practical: 0, credits: 3 },
          { index: 5, code: "ريض 217", name: "الجبر الخطي", theory: 3, practical: 0, credits: 3 },
          { index: 6, code: "هـ حا 218", name: "تنظيم ومعمارية الحاسب", theory: 2, practical: 2, credits: 4 },
          { index: 7, code: "عال 219", name: "هياكل البيانات", theory: 2, practical: 2, credits: 4 },
        ],
      },
      {
        id: "cs-2-2",
        level: 2,
        semester: 2,
        title: "المستوى الثاني - الترم الثاني",
        courses: [
          { index: 1, code: "اجت 221", name: "مهارات الاتصال", theory: 2, practical: 0, credits: 2 },
          { index: 2, code: "نجل 222", name: "اللغة الإنجليزية ٤", theory: 2, practical: 0, credits: 2 },
          { index: 3, code: "تم 223", name: "أنظمة الويب", theory: 2, practical: 2, credits: 4 },
          { index: 4, code: "عال 224", name: "تصميم وتحليل الخوارزميات", theory: 2, practical: 2, credits: 4 },
          { index: 5, code: "نظم 225", name: "مقدمة في قواعد البيانات", theory: 2, practical: 2, credits: 4 },
          { index: 6, code: "عال 227", name: "أسس البحث العلمي", theory: 3, practical: 0, credits: 3 },
        ],
      },
      {
        id: "cs-3-1",
        level: 3,
        semester: 1,
        title: "المستوى الثالث - الترم الأول",
        courses: [
          { index: 1, code: "تم 311", name: "أخلاقيات المهنة", theory: 2, practical: 0, credits: 2 },
          { index: 2, code: "نجل 312", name: "الكتابة الفنية", theory: 2, practical: 0, credits: 2 },
          { index: 3, code: "عال 313", name: "الذكاء الاصطناعي", theory: 2, practical: 2, credits: 4 },
          { index: 4, code: "تم 314", name: "البرمجة المرئية", theory: 2, practical: 2, credits: 4 },
          { index: 5, code: "نظم 315", name: "أساسيات شبكات الحاسب", theory: 2, practical: 2, credits: 4 },
          { index: 6, code: "تم 316", name: "إدارة قواعد البيانات", theory: 2, practical: 2, credits: 4 },
          { index: 7, code: "عال 317", name: "هندسة البرمجيات", theory: 2, practical: 2, credits: 4 },
        ],
      },
      {
        id: "cs-3-2",
        level: 3,
        semester: 2,
        title: "المستوى الثالث - الترم الثاني",
        courses: [
          { index: 1, code: "عال 321", name: "ندوة في علوم الحاسب", theory: 2, practical: 0, credits: 2 },
          { index: 2, code: "عال 322", name: "مواضيع مختارة في علوم الحاسب", theory: 3, practical: 0, credits: 3 },
          { index: 3, code: "عال 323", name: "رسومات الحاسب", theory: 2, practical: 2, credits: 4 },
          { index: 4, code: "عال 324", name: "أمن الحاسب", theory: 2, practical: 2, credits: 4 },
          { index: 5, code: "تم برمج 325", name: "تصميم وتطوير البرمجيات", theory: 2, practical: 2, credits: 4 },
          { index: 6, code: "عال 326", name: "نظم التشغيل المتقدمة", theory: 2, practical: 2, credits: 4 },
          { index: 7, code: "ريض 327", name: "التحليل العددي", theory: 3, practical: 0, credits: 3 },
        ],
      },
      {
        id: "cs-4-1",
        level: 4,
        semester: 1,
        title: "المستوى الرابع - الترم الأول",
        courses: [
          { index: 1, code: "عال 411", name: "مشروع التخرج ١", theory: 3, practical: 0, credits: 3 },
          { index: 2, code: "عال 412", name: "أنظمة اتخاذ القرارات والعمال الذكية", theory: 2, practical: 2, credits: 4 },
          { index: 3, code: "تم برمج 413", name: "تطوير تطبيقات الموبايل", theory: 2, practical: 2, credits: 4 },
          { index: 4, code: "تم برمج 414", name: "تصميم وتطوير البرمجيات المتقدم", theory: 2, practical: 2, credits: 4 },
        ],
      },
      {
        id: "cs-4-2",
        level: 4,
        semester: 2,
        title: "المستوى الرابع - الترم الثاني",
        courses: [
          { index: 1, code: "عال 421", name: "مشروع التخرج ٢", theory: 3, practical: 0, credits: 3 },
          { index: 2, code: "عال 422", name: "التنقيب عن البيانات", theory: 2, practical: 2, credits: 4 },
          { index: 3, code: "تم برمج 423", name: "تطوير تطبيقات الموبايل المتقدم", theory: 2, practical: 2, credits: 4 },
        ],
      },
    ],
  },
};

export function normalizeArabicSearch(text) {
  return String(text || "")
    .trim()
    .toLowerCase()
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ");
}

export function enrichSemesterStats(semester) {
  const courses = semester.courses || [];
  let totalTheory = 0;
  let totalPractical = 0;
  let totalCredits = 0;

  for (const course of courses) {
    totalTheory += Number(course.theory) || 0;
    totalPractical += Number(course.practical) || 0;
    totalCredits += Number(course.credits) || 0;
  }

  return {
    ...semester,
    courses,
    totalCourses: courses.length,
    totalTheory,
    totalPractical,
    totalCredits,
  };
}

export function getStudyPlan(major = "cs") {
  const rawPlan = STUDY_PLANS[String(major).toLowerCase()];
  if (!rawPlan) return null;

  const semesters = rawPlan.semesters.map(enrichSemesterStats);
  let totalCourses = 0;
  let totalTheory = 0;
  let totalPractical = 0;
  let totalCredits = 0;

  for (const semester of semesters) {
    totalCourses += semester.totalCourses;
    totalTheory += semester.totalTheory;
    totalPractical += semester.totalPractical;
    totalCredits += semester.totalCredits;
  }

  return {
    ...rawPlan,
    semesters,
    totalSemesters: semesters.length,
    totalCourses,
    totalTheory,
    totalPractical,
    totalCredits,
  };
}

export function getSemestersByLevel(level, major = "cs") {
  const plan = getStudyPlan(major);
  if (!plan) return [];

  if (!level || level === "all") {
    return plan.semesters;
  }

  const numericLevel = Number(level);
  return plan.semesters.filter((semester) => semester.level === numericLevel);
}

export function getSemesterCourses(level, semester, major = "cs") {
  const plan = getStudyPlan(major);
  if (!plan) return [];

  const target = plan.semesters.find(
    (item) =>
      item.level === Number(level) && item.semester === Number(semester)
  );
  return target ? target.courses : [];
}

export function filterStudyPlan({
  major = "cs",
  level = "all",
  query = "",
} = {}) {
  const levelSemesters = getSemestersByLevel(level, major);
  const normalizedQuery = normalizeArabicSearch(query);

  if (!normalizedQuery) {
    let matchedCoursesCount = 0;
    let matchedCreditsCount = 0;
    for (const semester of levelSemesters) {
      matchedCoursesCount += semester.totalCourses;
      matchedCreditsCount += semester.totalCredits;
    }
    return {
      semesters: levelSemesters,
      matchedCoursesCount,
      matchedCreditsCount,
    };
  }

  const filteredSemesters = [];
  let matchedCoursesCount = 0;
  let matchedCreditsCount = 0;

  for (const semester of levelSemesters) {
    const courses = semester.courses.filter((course) => {
      const normalizedName = normalizeArabicSearch(course.name);
      const normalizedCode = normalizeArabicSearch(course.code);
      return (
        normalizedName.includes(normalizedQuery) ||
        normalizedCode.includes(normalizedQuery)
      );
    });

    if (courses.length > 0) {
      const enriched = enrichSemesterStats({ ...semester, courses });
      filteredSemesters.push(enriched);
      matchedCoursesCount += enriched.totalCourses;
      matchedCreditsCount += enriched.totalCredits;
    }
  }

  return {
    semesters: filteredSemesters,
    matchedCoursesCount,
    matchedCreditsCount,
  };
}
