import Image from "next/image";
import SupportGlobe from "./SupportGlobe";
import { Breadcrumbs } from "@/components";
import { documentsVariants, ogImage, partnerVariants, utinetVariants } from "@/config";
import {
  Contact,
  PartnerHero,
  PartnerInfo,
  PartnerLogos,
  PartnerProducts,
  PartnerProperties,
  PartnerSplit,
  PartnerTextGrid,
} from "@/sections";

const title = "Системы хранения данных UTINET Prostor с ISCRA STORAGE | ARGO.TECH";
const description =
  "Компании UTINET и ARGO.TECH сотрудничают в разработке и сертификации отечественных систем хранения данных. Мы объединяем аппаратные платформы UTINET Prostor и программный комплекс ISCRA STORAGE в единые СХД.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/partners/utinet/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ARGO.TECH",
    url: "https://argo.tech/partners/utinet/",
    title,
    description,
    images: [ogImage("utinet")],
  },
};

const logo = {
  light: "/utinet/logo-light.svg",
  dark: "/utinet/logo.svg",
  width: 437,
  height: 50,
  alt: "UTINET",
  className: "lg:w-109.25",
};

const visual = (
  <div className="relative w-80 lg:w-112 xl:w-130 aspect-520/505 my-10 xl:mr-2">
    <Image
      src="/utinet/diamond-light.svg"
      width={383}
      height={369}
      alt=""
      priority
      className="dark:hidden absolute left-[13%] top-[12%] w-[73.7%] h-auto"
    />
    <Image
      src="/utinet/diamond.svg"
      width={520}
      height={505}
      alt=""
      priority
      className="hidden dark:block w-full h-auto"
    />
  </div>
);

const integrity = {
  title: "Целостность данных заложена в архитектуру",
  label: (
    <>
      <span className="accent-utinet font-normal">Сквозные контрольные суммы</span>{" "}
      проверка целостности на всём пути данных,
      <br className="hidden xl:inline" /> а не только на уровне диска. <span className="title-color font-normal">Copy-on-Write</span> данные никогда
      <br className="hidden xl:inline" /> не перезаписываются на месте, что исключает рассогласование после сбоев.
      <br className="hidden xl:inline" /> <span className="accent-utinet font-normal">Фоновый scrub</span> регулярная проверка всех блоков пула и автоматическое
      <br className="hidden xl:inline" /> исправление повреждений при наличии избыточности.
      <br className="hidden xl:inline" /> <span className="title-color font-normal">Самовосстановление</span> Native ZFS берёт корректную копию из RAID-Z
      <br className="hidden xl:inline" /> или зеркала и записывает исправленные данные обратно.
    </>
  ),
};

const certificate = documentsVariants.certificates.find(({ title }) => title.includes("UTINET Glovirt"));

export default function Utinet() {
  const { logos, minprom, products, benefits, protection } = utinetVariants;

  return (
    <main className="page-utinet font-sans bg-white dark:bg-black">
      <Breadcrumbs className="page-container pt-2 mb-5 font-light text-color" />
      <PartnerHero logo={logo} visual={visual} contentClassName="xl:pb-28 xl:gap-6">
        Компания UTINET надёжный технологический партнёр в области
        <br className="hidden xl:inline" /> импортозамещения, занимающий прочные позиции на рынке
        <br className="hidden xl:inline" /> российского оборудования для хранения данных.
      </PartnerHero>
      <PartnerLogos items={logos} gridClassName="md:grid-cols-4 md:min-h-22" />
      <PartnerSplit
        gridClassName="xl:grid-cols-[1fr_515px] xl:text-[25.5px]"
        rightClassName="flex items-center xl:pr-5"
        left={
          <p className="font-light leading-8.25">
            <span className="title-color font-medium">Компании UTINET и ARGO.TECH</span>{" "}
            сотрудничают в разработке
            <br className="hidden xl:inline" /> и сертификации отечественных систем хранения данных.
            <br className="hidden xl:inline" /> Мы объединяем аппаратные платформы UTINET Prostor
            <br className="hidden xl:inline" /> и программный комплекс ISCRA STORAGE в единые СХД.
            <br className="hidden xl:inline" /> Совместная разработка СХД для SMB и сертификация
            <br className="hidden xl:inline" /> совместимости с UTINET Glovirt подтверждают: решение готово
            <br className="hidden xl:inline" /> к работе в виртуализированных средах.
          </p>
        }
        right={
          <a
            href={certificate.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-start justify-between gap-3 xl:gap-2.5 group"
          >
            <p className="group-hover:title-color transition-colors font-light leading-8.25">
              Glovirt поддерживает высокую
              <br className="hidden xl:inline" /> доступность VM: восстановление
              <br className="hidden xl:inline" /> из снапшота до минуты, перенос
              <br className="hidden xl:inline" /> между кластерами и площадками
              <br className="hidden xl:inline" /> с минимальным прерыванием.
            </p>
            <Image
              src="/graviton/external-link.svg"
              width={36}
              height={36}
              alt={certificate.title}
              className="shrink-0 w-7 md:w-9 invert dark:invert-0 md:group-hover:scale-110 transition-transform"
            />
          </a>
        }
      />
      <PartnerInfo textClassName="title-color font-medium">
        <span className="accent-utinet">UTINET Prostor 4000:</span> Каждый блок под контролем
      </PartnerInfo>
      <PartnerTextGrid items={benefits} cellClassName="xl:pr-2.5" labelClassName="xl:whitespace-pre-line" />
      <PartnerInfo textClassName="title-color font-normal">
        Хранение для роста: начни с <span className="accent-utinet font-normal">Prostor 4000</span>
      </PartnerInfo>
      <PartnerProducts
        products={products}
        minprom={minprom}
        buttonClassName="button-accent-utinet opacity-100"
      />
      <PartnerInfo textClassName="title-color">
        <span className="accent-utinet font-normal">UTINET Prostor 4000:</span>{" "}
        Надёжное хранение для малого и среднего бизнеса
      </PartnerInfo>
      <PartnerProperties items={partnerVariants.properties} />
      <PartnerInfo textClassName="title-color">
        <span className="accent-utinet font-normal">UTINET Prostor 4000:</span>{" "}
        Российское решение, где данные защищены на каждом уровне
      </PartnerInfo>
      <PartnerTextGrid items={[integrity, ...protection]} cellClassName="xl:pr-2.5" labelClassName="xl:whitespace-pre-line" />
      <PartnerSplit
        hidePlus
        className="mt-10 md:mt-16 xl:mt-25"
        gridClassName="md:grid-cols-2"
        rightClassName="p-0! flex flex-col"
        left={
          <div className="flex flex-col gap-4">
            <p className="main-text xl:leading-6">Гарантия и поддержка</p>
            <h2 className="text-[#539acd] dark:text-[#ededed] uppercase text-2xl lg:text-3xl font-medium">
              Сопровождение до 10 лет
            </h2>
            <p className="text-base md:text-xl lg:text-2xl leading-7.5">
              Платформа UTINET PROSTOR и программный комплекс
              <br className="hidden xl:inline" /> ARGO.TECH образуют единую экосистему. Мы предоставляем
              <br className="hidden xl:inline" /> расширенное гарантийное сопровождение на весь жизненный
              <br className="hidden xl:inline" /> цикл оборудования. Вы получаете не просто «железо»
              <br className="hidden xl:inline" /> и лицензию, а стабильное решение с поддержкой до 10 лет.
            </p>
          </div>
        }
        right={
          <>
            <div className="border-b main-border px-4 py-8 xl:pt-7.25 xl:pb-9.5 xl:px-9.25">
              <h3 className="text-[#1f1f1f] dark:text-white text-lg md:text-xl lg:text-2xl font-medium mb-5">
                Полный цикл поддержки
              </h3>
              <p className="main-text xl:leading-6">
                Мы сопровождаем инфраструктуру по всей России, обеспечивая
                своевременные обновления и помощь инженеров на всех этапах эксплуатации.
              </p>
            </div>
            <div className="flex-center flex-1 px-4 py-8 xl:px-9.25 xl:py-7.25">
              <SupportGlobe />
            </div>
          </>
        }
      />
      <Contact source="UTINET" />
    </main>
  );
}
