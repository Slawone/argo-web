import Image from "next/image";
import { Breadcrumbs } from "@/components";
import { ogImage } from "@/config";
import {
  Contact,
  PartnerHero,
  PartnerInfo,
  PartnerProducts,
  PartnerSplit,
  PartnerTextGrid,
} from "@/sections";
import { benefits, products } from "./content";
import styles from "./amur.module.css";

const title = "AMUR и ARGO.TECH | ARGO.TECH";
const description =
  "AMUR и ARGO.TECH объединяют аппаратные платформы и программные технологии для создания масштабируемых систем хранения данных.";
const canonical = "/partners/amur/";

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
    images: [ogImage("amur")],
  },
};

const heroVisual = (
  <div className={styles.heroVisual}>
    <Image
      src="/amur/logo-front.svg"
      width={573}
      height={175}
      alt="AMUR"
      priority
      className={`${styles.heroLogo} ${styles.heroLogoFront}`}
    />
    <Image
      src="/amur/logo-reflection.svg"
      width={573}
      height={175}
      alt=""
      priority
      className={`${styles.heroLogo} ${styles.heroLogoReflection}`}
    />
  </div>
);

const splitClassName = "text-[#a1a1a1] xl:leading-[33.2px]";

export default function Amur() {
  return (
    <main className="bg-black font-sans">
      <Breadcrumbs className="page-container pt-2 mb-5 font-light text-color" lastLabel="AMUR" />
      <PartnerHero
        visual={heroVisual}
        className="md:min-h-96 xl:min-h-130 xl:grid-cols-[655fr_615fr] xl:px-0 max-md:[&>div:last-child]:flex max-md:[&>div:last-child]:justify-center"
        contentClassName="xl:-translate-y-8 xl:[&_h1]:text-[20.5px] xl:[&_h1]:leading-[1.5]"
      >
        надёжный партнёр в области импортозамещения,
        <br className="hidden xl:inline" /> занимающий лидирующие позиции на рынке
        <br className="hidden xl:inline" /> российской вычислительной техники.
      </PartnerHero>

      <section className="page-container px-4 py-8 md:py-12 xl:px-0 xl:pt-18.5 xl:pb-19.75" aria-label="Intel">
        <ul className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-5 lg:gap-x-12.75" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <li key={index} className={`${styles.intelLogo} mx-auto max-md:nth-[n+3]:hidden`} />
          ))}
        </ul>
      </section>

      <PartnerSplit
        hidePlus
        className="mt-2 md:mt-4 xl:mt-13"
        gridClassName={`${splitClassName} xl:min-h-68.5`}
        leftClassName="md:flex md:items-center xl:pr-5"
        rightClassName="xl:pr-4"
        left={
          <p>
            <strong className="font-medium text-white">AMUR и ARGO.TECH</strong>{" "}
            Объединяем компетенции в области
            <br className="hidden xl:inline" /> производства вычислительной техники и разработки программных
            <br className="hidden xl:inline" /> технологий хранения данных. Наш подход открывает возможности
            <br className="hidden xl:inline" /> для создания масштабируемых систем хранения, адаптированных
            <br className="hidden xl:inline" /> к задачам корпоративного бизнеса и государственных организаций.
          </p>
        }
        right={
          <p>
            Аппаратные платформы AMUR и программные
            <br className="hidden xl:inline" /> технологии ARGO.TECH — основа для
            <br className="hidden xl:inline" /> проектирования современной инфраструктуры
            <br className="hidden xl:inline" /> хранения данных.
          </p>
        }
      />
      <PartnerInfo textClassName="font-bold text-white xl:text-[30px]">
        Объединяем технологии. Расширяем возможности.
      </PartnerInfo>
      <PartnerSplit
        hidePlus
        gridClassName={splitClassName}
        left={
          <p>
            Сочетание аппаратных возможностей AMUR и программной
            <br className="hidden xl:inline" /> архитектуры ARGO.TECH позволяет проектировать решения с
            <br className="hidden xl:inline" /> учётом индивидуальных требований бизнеса, сохраняя гибкость
            <br className="hidden xl:inline" /> конфигураций, свободу масштабирования и возможность
            <br className="hidden xl:inline" /> долгосрочного развития инфраструктуры.
          </p>
        }
        right={
          <p>
            Разнообразие аппаратных платформ AMUR
            <br className="hidden xl:inline" /> открывает возможности для построения
            <br className="hidden xl:inline" /> систем хранения различного масштаба — от
            <br className="hidden xl:inline" /> компактных корпоративных решений до
            <br className="hidden xl:inline" /> комплексной инфраструктуры центров
            <br className="hidden xl:inline" /> обработки данных.
          </p>
        }
      />
      <PartnerInfo textClassName="font-bold text-[#d4d4d4] xl:text-[30px]">
        Две компании. Общая инженерная философия.
      </PartnerInfo>
      <PartnerProducts
        products={products}
        minprom="/amur/minprom.svg"
        className="[&_h3]:text-[#d4d4d4]"
        modelClassName="font-bold"
        buttonClassName="rounded-lg border-[#1f1f1f] bg-linear-to-b from-[#70cffe] via-[#3494e4] to-[#3977ef] text-black md:h-11 md:px-7.5"
      />
      <div className="pt-8 md:pt-12.75">
        <PartnerTextGrid
          items={benefits}
          titleClassName="text-[#3494e4]"
          gridClassName="[&_h3]:font-bold [&_.lucide-plus]:hidden"
          cellClassName="xl:pr-7.5"
          labelClassName="text-[#d4d4d4] xl:whitespace-pre-line"
        />
      </div>
      <Contact source="AMUR" />
    </main>
  );
}
