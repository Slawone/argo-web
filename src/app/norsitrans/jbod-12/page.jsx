import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components";
import { norsiProductsVariants, norsiVariants, ogImage } from "@/config";
import {
  Contact,
  PartnerInfo,
  PartnerLogos,
  PartnerProductHero,
  PartnerProducts,
  PartnerSplit,
  PartnerTable,
  PartnerTextGrid,
} from "@/sections";

const title = "Дисковый массив Норси Транс JBOD-12 | ARGO.TECH";
const description =
  "JBOD-12 — двухпутевой массив с горячей заменой SAS-модулей ввода-вывода и блоков питания. Поддерживает установку до 12 дисков форм-фактора 3.5″.";
const canonical = "/norsitrans/jbod-12/";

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
    images: [ogImage("jbod-12")],
  },
};

const textColor = "text-[#1f1f1f] dark:text-[#ededed]";
const infoClassName = `${textColor} font-normal xl:text-[30px]`;

function TechnologyLink({ href, children }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 w-full max-w-62.5 items-center justify-center gap-2.5 rounded-lg border border-[#1f1f1f] bg-[#ededed] px-4 py-2 text-base font-light text-black transition-transform md:hover:scale-105"
    >
      {children}
      <Image src="/norsitrans/technology.svg" width={19} height={19} alt="" />
    </Link>
  );
}

const registryRow = [
  "Реестр Минпромторг",
  <a
    key="registry"
    href="https://tovarminpro.online/extract/466782"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 hover:underline"
    aria-label="Да, открыть запись JBOD-12 в реестре Минпромторга"
  >
    Да <Image src="/norsitrans/registry.svg" width={36} height={36} alt="" />
  </a>,
];

export default function NorsiJbod12() {
  const { features, specifications } = norsiProductsVariants.jbod12;

  return (
    <main className="font-sans bg-white dark:bg-black">
      <Breadcrumbs className="page-container pt-2 mb-5 font-light text-color" lastLabel="JBOD-12" />
      <PartnerProductHero
        title={"Дисковый массив\nНорси Транс JBOD-12"}
        titleClassName={`${textColor} normal-case`}
        subtitle={
          <>
            Это двухпутевой массив с горячей заменой SAS-<br className="hidden xl:inline" />модулей ввода-вывода и блоков питания.
            <br className="hidden xl:inline" /> Поддерживает установку до 12 дисков форм-фактора
            <br className="hidden xl:inline" /> 3.5&quot;, оснащён Ethernet-управлением и встроенной
            <br className="hidden xl:inline" /> диагностикой.
          </>
        }
        subtitleClassName={`${textColor} font-light`}
        image={{ src: "/norsitrans/jbod12-hero-dark.svg", width: 657, height: 227 }}
        imageLight={{
          src: "/norsitrans/jbod12-hero-light.svg",
          width: 527,
          height: 97,
          className: "md:w-full md:ml-0 md:mt-0",
        }}
        imageClassName="md:mt-12 md:mx-auto md:w-full md:max-w-131.75"
        serverOffset={{ x: 65, y: 65, right: 65 }}
      />
      <PartnerLogos items={norsiVariants.brandLogos} />
      <PartnerSplit
        hidePlus
        className="mt-2 md:mt-4 xl:mt-13"
        gridClassName={`${textColor} md:grid-cols-[793fr_477fr] xl:text-[27px] xl:leading-[33.2px]`}
        leftClassName="xl:pr-4"
        cellClassName="xl:px-7.5"
        left={
          <p>
            <span className="font-medium">JBOD-12</span> используется как расширение ёмкости для СХД и как элемент
            <br className="hidden xl:inline" /> отказоустойчивых SAS-топологий.
            <br className="hidden xl:inline" /> Он совместим с жёсткими дисками Western Digital, Seagate и Toshiba
            <br className="hidden xl:inline" /> ёмкостью до 22 ТБ (интерфейс SAS/SATA, скорость 6G/12G).
            <br className="hidden xl:inline" /> Массив внесён в реестр промышленной продукции Минпромторга России
            <br className="hidden xl:inline" /> и предназначен для построения отказоустойчивых SAS-топологий
            <br className="hidden xl:inline" /> в системах хранения данных.
          </p>
        }
        right={
          <div className="flex h-full flex-col justify-between gap-8">
            <p className="text-base md:text-lg xl:text-[19px] xl:leading-[33.2px]">
              Файловая система Native ZFS ISCRA STORAGE видит
              <br className="hidden xl:inline" /> каждый из 12 дисков как отдельное устройство и собирает
              <br className="hidden xl:inline" /> из них vdev(виртуальные устройства) например, RAID-Z2
              <br className="hidden xl:inline" /> или зеркала.
            </p>
            <TechnologyLink href="/technology/nativezfs/">Native ZFS ISCRA</TechnologyLink>
          </div>
        }
      />
      <PartnerInfo textClassName={infoClassName}>
        <span className="accent-norsi">Простота обслуживания</span> — горячая замена SAS-модулей и питания
      </PartnerInfo>
      <PartnerTextGrid
        items={features}
        titleClassName={textColor}
        labelClassName={`${textColor} xl:whitespace-pre-line`}
        cellClassName="xl:pr-2.5"
      />
      <PartnerInfo textClassName={infoClassName}>
        Норси Транс: <span className="accent-norsi">платформа, на которой данные чувствуют себя в безопасности</span>
      </PartnerInfo>
      <PartnerProducts
        products={norsiVariants.products}
        minprom={norsiVariants.minprom}
        buttonClassName="button-accent-norsi"
        className="[&_.text-color]:text-[#1f1f1f] dark:[&_.text-color]:text-[#a1a1a1]"
      />
      <PartnerInfo textClassName={infoClassName}>Основные характеристики: JBOD 12</PartnerInfo>
      <PartnerTable
        rows={[...specifications, registryRow]}
        gridClassName="grid-cols-[42fr_58fr] md:grid-cols-[minmax(200px,300fr)_970fr]"
        minWidthClassName="min-w-0"
        cellClassName={`${textColor} min-w-0 items-start px-3 py-5 xl:px-8 xl:py-8.25 text-sm sm:text-base md:text-xl xl:text-[23px] xl:leading-[33.2px] [overflow-wrap:anywhere]`}
        columnClassNames={["font-bold xl:whitespace-pre-line xl:text-2xl xl:leading-[33.2px] xl:pr-7.5", "font-light"]}
      />
      <PartnerSplit
        hidePlus
        className="mt-10 md:mt-16 xl:mt-25"
        gridClassName={`${textColor} md:grid-cols-[67fr_60fr] xl:text-[27px] xl:leading-[33.2px]`}
        cellClassName="xl:px-7.5"
        left={
          <p>
            <span className="font-medium">JBOD-12</span> использует подсистему диагностики отказов
            <br className="hidden xl:inline" /> ISCRA STORAGE. FMA получает события от дисков, HBA
            <br className="hidden xl:inline" /> и транспорта, определяет неисправный компонент (FRU)
            <br className="hidden xl:inline" /> и при необходимости изолирует его, подключает hot spare
            <br className="hidden xl:inline" /> и уведомляет администратора по e-mail, SNMP и syslog.
            <br className="hidden xl:inline" /> Для дисковых полок это особенно важно: причина сбоя
            <br className="hidden xl:inline" /> может быть не в самом диске, а в кабеле, экспандере
            <br className="hidden xl:inline" /> или backplane.
          </p>
        }
        right={
          <div className="flex flex-col gap-8 xl:gap-10">
            <p>
              Наглядность WebUI: диски отображаются по шасси
              <br className="hidden xl:inline" /> и слотам, с характеристиками и привязкой к пулам
              <br className="hidden xl:inline" /> — это упрощает проверку конфигурации, расширение
              <br className="hidden xl:inline" /> и сервисные работы. FMA предсказывает сбои,
              <br className="hidden xl:inline" /> а не только реагирует на них, и изолирует
              <br className="hidden xl:inline" /> неисправные компоненты без участия
              <br className="hidden xl:inline" /> администратора
            </p>
            <TechnologyLink href="/technology/fma/">FMA</TechnologyLink>
          </div>
        }
      />
      <Contact source="Норси Транс JBOD-12" />
    </main>
  );
}
