import {
  PartnerProductHero,
  PartnerLogos,
  PartnerInfo,
  PartnerCompound,
  PartnerMechanisms,
  PartnerTextGrid,
  PartnerProducts,
  Contact,
} from "@/sections";
import { Breadcrumbs } from "@/components";
import { norsiVariants, norsiProductsVariants, partnerVariants, ogImage } from "@/config";

const REESTR_URL = "https://gisp.gov.ru/goods/#/product/5137895";
const MODEL = "ТИАРА-А4";

const title = `Двухконтроллерная СХД Норси-Транс ТИАРА-А4 | ARGO.TECH`;
const description =
  "СХД ТИАРА-А4 в корпусе 4U с ISCRA STORAGE(СХД АРГО): два контроллера, до 24 накопителей, Ethernet до 100 Гбит/с, Fibre Channel 16/32 Гбит/с. Запросите КП.";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: "/partners/norsitrans/tiara-a4/",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ARGO.TECH",
    url: "https://argo.tech/partners/norsitrans/tiara-a4/",
    title,
    description,
    images: [ogImage("tiara-a4")],
  },
};

export default function NorsiTiaraA4() {
  const { compoundTabs, features, mechanisms } = norsiProductsVariants.tiaraA4;
  const { jbods } = norsiProductsVariants.paladin212;

  return (
    <main className="font-sans bg-black">
      <Breadcrumbs
        className="page-container pt-2 mb-5 font-light text-color"
        lastLabel={MODEL}
      />
      <PartnerProductHero
        title={"Двухконтроллерная\nсистема хранения данных\nТИАРА-А4"}
        subtitle={"Два контроллера. Ноль простоев.\nОдна система: множество государственных задач"}
        image={{ src: "/norsitrans/tiara-hero.svg", width: 768, height: 353 }}
        serverOffset={{ x: 86, y: 85 }}
      />
      <PartnerLogos items={norsiVariants.brandLogos} />
      <PartnerInfo className="pt-2 md:pt-4 xl:pt-13">
        <span className="font-medium xl:text-[30px]">
          <span className="title-color">Непрерывность.</span>{" "}
          <span className="accent-norsi">Масштабирование.</span>{" "}
          <span className="title-color">Отказоустойчивость.</span>
        </span>
      </PartnerInfo>
      <PartnerCompound tabs={compoundTabs} reestrHref={REESTR_URL} accent={partnerVariants.accents.norsi}>
        <span className="title-color font-normal">
          Двухконтроллерная система хранения данных: {MODEL}:
        </span>{" "}
        Отечественная СХД в корпусе 4U, предназначенная для построения
        отказоустойчивых кластеров виртуализации, баз данных и критически
        важных для бизнеса решений.
      </PartnerCompound>
      <PartnerInfo>
        <span className="xl:text-[30px]">
          <span className="title-color font-normal">{MODEL}:</span>{" "}
          <span className="accent-norsi">Плотность без компромиссов</span>
        </span>
      </PartnerInfo>
      <PartnerTextGrid items={features} />
      <div className="h-10 xl:h-25" />
      <PartnerProducts
        products={jbods}
        minprom={norsiVariants.minprom}
        buttonClassName="button-accent-norsi"
      />
      <PartnerInfo>
        <span className="xl:text-[30px]">
          <span className="accent-norsi">Основные механизмы сохранности данных:</span>{" "}
          <span className="title-color font-normal">НОРСИ ТРАНС {MODEL}</span>
        </span>
      </PartnerInfo>
      <PartnerMechanisms items={mechanisms} />
      <Contact source={`Норси Транс ${MODEL}`} />
    </main>
  );
}
