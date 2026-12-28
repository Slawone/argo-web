import { Breadcrumbs } from "@/components";
import { DocumentList } from "@/sections";
import { documentsVariants, ogImage } from "@/config";

export const metadata = {
  title: "Документация ISCRA STORAGE | ARGO.TECH",
  description:
    "Техническая документация ISCRA STORAGE OS: руководства по установке, настройке, эксплуатации и управлению российскими системами хранения данных.",
  alternates: {
    canonical: "/reestr/",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ARGO.TECH",
    url: "https://argo.tech/reestr/",
    title: "Документация ISCRA STORAGE | ARGO.TECH",
    description:
      "Техническая документация ISCRA STORAGE OS: руководства по установке, настройке, эксплуатации и управлению российскими системами хранения данных.",
    images: [ogImage("reestr")],
  },
};

export default function DocumentsPage() {
  const { reestr } = documentsVariants;

  return (
    <main className="font-sans bg-black">
      <section className="section-py">
        <div className="page-container">
          <Breadcrumbs className="mb-5 font-light text-color" />
          <h1 className="text-[20px] md:text-[45px] uppercase title-color font-medium mb-7.5">
            {"Документация ISCRA STORAGE (№5850 / 20.09.2019)"}
          </h1>

          <p className="font-light text-[16px] md:text-[18px] text-color border-b border-b-white/14 pb-2 mb-7.5">
            Дата последнего обновления - 11.11.2025
          </p>

          <DocumentList items={reestr} />
        </div>
      </section>
    </main>
  );
}
