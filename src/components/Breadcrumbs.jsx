"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buildBreadcrumbJsonLd } from "@/lib/jsonLd";

const ruMap = {
  calculator: "Калькулятор Native ZFS",
  docs: "Документы",
  storage: "Хранение",
  partners: "Партнеры",
  graviton: "Гравитон",
  norsitrans: "Норси Транс",
  utinet: "Ютинет",
  iscrastorage: "ISCRA STORAGE",
  s3storage: "S3 STORAGE",
  certification: "Сертификаты",
  technology: "Технологии",
  nativezfs: "Native ZFS",
  uberblock: "Uberblock",
  dataset: "Dataset",
  vdev: "VDEV",
  pool: "POOL",
  "raid-z": "RAID-Z",
  "raid-z1": "RAID-Z1",
  "raid-z2": "RAID-Z2",
  "raid-z3": "RAID-Z3",
  error: "Unrecoverable Read Error",
  nfs: "NFS",
  dittoblocks: "Ditto blocks",
  fma: "FMA",
  crow: "C/ROW",
  writableclone: "Writable Clone",
  atomicsnapshot: "Atomic Snapshot",
  arc: "ARC",
  slog: "SLOG",
  mrumfu: "MRU / MFU",
  about: "О компании",
  documentation: "Документация",
  blog: "Блог",
  s3: "S3",
  monitoring: "Мониторинг",
  ai: "ИИ",
  reestr: 'Документация ISCRA STORAGE',
};

const unlinkedSegments = new Set(["technology"]);

export const Breadcrumbs = ({ className, lastLabel }) => {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const hrefFor = (index) => {
    if (index === 0 && segments[0] === "norsitrans") return "/partners/norsitrans/";
    return "/" + segments.slice(0, index + 1).join("/");
  };

  const labelFor = (segment, index) =>
    index === segments.length - 1 && lastLabel
      ? lastLabel
      : ruMap[segment] || decodeURIComponent(segment);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { href: "/", label: "Главная" },
    ...segments
      .map((segment, index) => ({
        segment,
        href: hrefFor(index),
        label: labelFor(segment, index),
      }))
      .filter(({ segment }) => !unlinkedSegments.has(segment)),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <nav className={className}>
        <Link href={"/"} className="hover:text-black dark:hover:text-white">
          Главная
        </Link>

        {segments.map((segment, index) => {
          const href = hrefFor(index);
          const isLast = index === segments.length - 1;
          const label = labelFor(segment, index);

          return (
            <span className="hover:text-black dark:hover:text-white" key={href}>
              {" / "}
              {isLast || unlinkedSegments.has(segment) ? (
                <span>{label}</span>
              ) : (
                <Link href={href}>{label}</Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
};
