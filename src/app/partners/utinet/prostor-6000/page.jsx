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

const model = "UTINET Prostor 6000";
const title = `Система хранения данных ${model} | ARGO.TECH`;
const description =
  "UTINET Prostor 6000 — унифицированная СХД (SAN/NAS) для критической инфраструктуры с поддержкой до 1616 накопителей общим объёмом до 23,53 ПБ.";
const canonical = "/partners/utinet/prostor-6000/";
const assetPath = "/utinet/prostor-6000";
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
    images: [ogImage("prostor-6000")],
  },
};

export default function UtinetProstor6000() {
  return (
    <main className="bg-black font-sans">
      <Breadcrumbs className="page-container pt-2 mb-5 font-light text-color" lastLabel={model} />
      <PartnerProductHero
        title={`Система хранения данных\n${model}`}
        titleClassName="text-white normal-case"
        subtitle={
          <span className="ml-auto block max-w-123">
            Унифицированная СХД (SAN/NAS) для критической
            <br className="hidden xl:inline" /> инфраструктуры. Поддерживает до 1616 накопителей
            <br className="hidden xl:inline" /> общим объемом до 23,53 ПБ. Оснащена двумя
            <br className="hidden xl:inline" /> контроллерами и резервируемыми БП 1200 Вт.
          </span>
        }
        subtitleClassName="text-[#ededed] font-light"
        image={{ src: `${assetPath}/hero.svg`, width: 700, height: 300 }}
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
        <div className="space-y-8 text-[#ededed] xl:text-[28px] xl:leading-[33.2px]">
          <p>
            Российская унифицированная система хранения
            <br className="hidden xl:inline" /> данных формата 2U с двумя контроллерами в базовой
            <br className="hidden xl:inline" /> комплектации
          </p>
          <div>
            <h2 className="accent-utinet font-normal">Модельный ряд и архитектура</h2>
            <p>
              В линейку входят модели 6024B / 6048B / 6084B /
              <br className="hidden xl:inline" /> 6132B. Модели с разным количеством дисков и
              <br className="hidden xl:inline" /> поддержкой HDD и SSD
            </p>
          </div>
        </div>
      </PartnerCompound>
      <div className="pt-8 md:pt-12.75">
        <PartnerTextGrid
          items={overview}
          titleClassName="accent-utinet"
          labelClassName={gridLabelClassName}
          cellClassName="xl:pr-8.5"
          gridClassName={gridClassName}
        />
      </div>
      <PartnerInfo textClassName={infoClassName}>
        {model}: <span className="accent-utinet">уверенность в каждом байте данных</span>
      </PartnerInfo>
      <PartnerTextGrid
        items={features}
        labelClassName={gridLabelClassName}
        cellClassName="xl:pr-8.5"
        gridClassName={gridClassName}
      />
      <PartnerInfo textClassName={infoClassName}>
        Основные механизмы сохранности данных: <span className="accent-utinet">{model}</span>
      </PartnerInfo>
      <PartnerMechanisms
        items={mechanisms}
        columnClassName="md:grid-cols-[minmax(0,27fr)_minmax(0,73fr)] md:[&>dt]:whitespace-pre-line md:[&>dt]:[overflow-wrap:anywhere] [&>dt]:font-medium xl:[&>dt]:pr-5"
        textClassName={gridLabelClassName}
      />
      <div className="pt-8 md:pt-12.75">
        <PartnerTextGrid
          items={service}
          gridClassName={gridClassName}
          titleClassName="accent-utinet xl:whitespace-pre-line"
          labelClassName={gridLabelClassName}
          cellClassName="xl:pr-8.5"
        />
      </div>
      <Contact source={model} />
    </main>
  );
}
