import Link from "next/link";
import { ArrowRight, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  cleanFileTitle,
  getDriveUrls,
  getLevelLabel,
  getMajorLabel,
  getSemesterLabel,
} from "@/lib/academics";
import { getFileFormatMeta } from "../utils/fileFormat";
import InfoDialog from "./InfoDialog";
import PreviewFrame from "./PreviewFrame";

function formatPageCount(count) {
  if (count === 1) return "صفحة واحدة";
  if (count === 2) return "صفحتان";
  if (count >= 3 && count <= 10) return `${count} صفحات`;
  return `${count} صفحة`;
}

export default function MaterialDetailView({ material }) {
  const format = getFileFormatMeta(material.mimeType);
  const displayTitle = cleanFileTitle(material.title);
  const pageCount = Number(material.pages ?? material.pageCount);
  const { viewUrl, previewUrl, downloadUrl } = getDriveUrls(
    material.driveId,
    material.mimeType,
  );

  const detailRows = [
    { label: "المادة", value: material.subject },
    { label: "الأستاذ", value: material.instructor },
    { label: "التخصص", value: getMajorLabel(material.major) },
    { label: "المستوى", value: getLevelLabel(material.level) },
    { label: "الترم", value: getSemesterLabel(material.semester) },
    { label: "الصيغة", value: format.label },
    { label: "الحجم", value: material.sizeMB ? `${material.sizeMB} MB` : "" },
    {
      label: "عدد الصفحات",
      value: pageCount > 0 ? formatPageCount(pageCount) : "",
    },
  ].filter((row) => Boolean(row.value));

  return (
    <div className="w-full flex flex-col gap-2.5 font-cairo">
      <div className="flex flex-wrap items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-4">
        <div className="md:justify-self-start">
          <Button
            variant="ghost"
            icon={<ArrowRight />}
            render={<Link href="/materials" />}
          >
            العودة للملازم
          </Button>
        </div>

        <div className="flex min-w-0 items-center justify-center gap-1.5 sm:gap-2 md:justify-self-center">
          <h1
            dir="auto"
            title={displayTitle}
            className="hidden md:block max-w-xs lg:max-w-md xl:max-w-lg truncate text-sm lg:text-base font-bold text-foreground"
          >
            {displayTitle}
          </h1>

          {pageCount > 0 && (
            <p className="hidden md:block shrink-0">• {formatPageCount(pageCount)}</p>
          )}

          <InfoDialog title={displayTitle} details={detailRows} />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 md:justify-self-end">
          <Button
            variant="ghost"
            icon={<ExternalLink />}
            render={
              <a href={viewUrl} target="_blank" rel="noopener noreferrer" />
            }
          >
            عرض على درايف
          </Button>

          <Button
            variant="default"
            icon={<Download />}
            render={
              <a href={downloadUrl} target="_blank" rel="noopener noreferrer" />
            }
          >
            تحميل
          </Button>
        </div>
      </div>

      <PreviewFrame previewUrl={previewUrl} title={displayTitle} />
    </div>
  );
}
