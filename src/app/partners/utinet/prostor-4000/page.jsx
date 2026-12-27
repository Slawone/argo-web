import { Breadcrumbs } from "@/components";
import { ogImage } from "@/config";
import {
  Contact,
  PartnerCompound,
  PartnerInfo,
  PartnerLogos,
  PartnerMechanisms,
  PartnerProductHero,
  PartnerTextGrid,
} from "@/sections";
import { features, mechanisms, overview, service, tabs } from "./content";

const model = "UTINET Prostor 4000";
const title = `Система хранения данных ${model} | ARGO.TECH`;
const description =
  "UTINET Prostor 4000 — российская линейка высокоплотных гибридных систем хранения данных формата 4U для корпоративных ИТ-инфраструктур и ЦОД.";
const canonical = "/partners/utinet/prostor-4000/";
const assetPath = "/utinet/prostor-4000";
const logos = Array.from({ length: 5 }, (_, index) => ({
  src: `${assetPath}/logo-${index + 1}.svg`,
  width: 154,
  height: 18,
  label: "UTINET",
  href: "/partners/utinet/",
}));

const infoClassName = "text-white font-normal xl:text-[30px]";
const gridLabelClassName = "text-[#ededed] xl:whitespace-pre-line";
const gridClassName = "xl:[&_h3]:leading-6";

export const metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ARGO.TECH",
    url: `https://argo.tech${canonical}`,
    title,
    description,
    images: [ogImage("prostor-4000")],
  },
};

export default function UtinetProstor4000() {
  return (
    <main className="bg-black font-sans">
      <Breadcrumbs className="page-container pt-2 mb-5 font-light text-color" lastLabel={model} />
      <PartnerProductHero
        title={`Система хранения данных\n${model}`}
        titleClassName="text-white normal-case"
        subtitle={
          <span className="ml-auto block max-w-107.5">
            российская линейка высокоплотных гибридных
            <br className="hidden xl:inline" /> систем хранения данных формата 4U,
            <br className="hidden xl:inline" /> предназначенная для корпоративных
            <br className="hidden xl:inline" /> ИТ-инфраструктур и центров обработки данных.
          </span>
        }
        subtitleClassName="text-[#ededed] font-light"
        image={{ src: `${assetPath}/hero.svg`, width: 630, height: 350 }}
        serverOffset={{ x: 0, y: 0 }}
      />
      <PartnerLogos items={logos} />
      <PartnerCompound
        className="mt-2 md:mt-4 xl:mt-13"
        showHeading={false}
        tabs={tabs}
        listClassName="font-medium md:leading-[26.4px] gap-0"
        reestrVariant="primary"
        reestrHref="https://reestr.digital.gov.ru/reestr/307200/"
        accent={{
          tab: "bg-[#539acd] text-white",
          tabIdle: "text-[#ededed] hover:text-white",
          text: "accent-utinet",
          line: "text-[#ededed]",
          row: "bg-[#1d2332]",
          rowLabel: "text-[#ededed]",
          number: "text-[#ededed]",
        }}
      >
        <div className="space-y-5 text-[#ededed] xl:space-y-7.5 xl:text-2xl xl:leading-7.5">
          <p>
            Российская линейка систем хранения данных формата 4U для
            <br className="hidden xl:inline" /> корпоративной инфраструктуры
            <br className="hidden xl:inline" /> и ЦОД. Современное решение начального уровня
            <br className="hidden xl:inline" /> для корпоративных ИТ-систем
          </p>
          <div>
            <h2 className="accent-utinet font-normal">Модельный ряд и архитектура</h2>
            <p>
              В линейку входят модели 4024A / 4024T, 4048A / 4048T,
              <br className="hidden xl:inline" /> 4084A / 4084T и 4132A / 4132T
              <br className="hidden xl:inline" /> (семейство включает гибридные и унифицированные
              <br className="hidden xl:inline" /> конфигурации для круглосуточной работы)
            </p>
          </div>
        </div>
      </PartnerCompound>
      <div className="pt-8 md:pt-12.75">
        <PartnerTextGrid
          items={overview}
          titleClassName="text-white"
          labelClassName={gridLabelClassName}
          gridClassName={gridClassName}
        />
      </div>
      <PartnerInfo textClassName={infoClassName}>
        {model}: <span className="accent-utinet">высокая производительность и надежность</span>
      </PartnerInfo>
      <PartnerTextGrid
        items={features}
        titleClassName="text-white"
        labelClassName={gridLabelClassName}
        cellClassName="xl:pr-8.5"
        gridClassName={gridClassName}
      />
      <PartnerInfo textClassName={infoClassName}>
        Основные механизмы сохранности данных: <span className="accent-utinet">{model}</span>
      </PartnerInfo>
      <PartnerMechanisms
        items={mechanisms}
        columnClassName="[&>dt]:font-medium [&>dt]:text-[#ededed]"
        textClassName={`${gridLabelClassName} xl:text-2xl xl:leading-[33.2px]`}
      />
      <div className="pt-8 md:pt-12.75">
        <PartnerTextGrid
          items={service}
          titleClassName="text-white"
          labelClassName={gridLabelClassName}
          gridClassName={gridClassName}
        />
      </div>
      <Contact source={model} />
    </main>
  );
}
