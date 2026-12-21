import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components";
import { norsiVariants } from "@/config";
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

export default function JbodPage({
  diskCount,
  formFactor,
  hero,
  registryUrl,
  features,
  specifications,
  overview,
  nativeZfs,
  featuresTitle,
  productsTitle,
  tableTitle,
  diagnostics,
  webUi,
}) {
  const isJbod25 = diskCount === 25;
  const isJbod120 = diskCount === 120;
  const name = `JBOD-${diskCount}`;
  const registryRow = [
    "Реестр Минпромторг",
    <a
      key="registry"
      href={registryUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 hover:underline"
      aria-label={isJbod120 ? "Открыть реестр Минпромторга" : `Да, открыть запись ${name} в реестре Минпромторга`}
    >
      Да <Image src="/norsitrans/registry.svg" width={36} height={36} alt="" />
    </a>,
  ];

  return (
    <main className="font-sans bg-white dark:bg-black">
      <Breadcrumbs className="page-container pt-2 mb-5 font-light text-color" lastLabel={name} />
      {hero ?? (
        <PartnerProductHero
          title={`Дисковый массив\nНорси Транс ${name}`}
          titleClassName={`${textColor} normal-case`}
          subtitle={
            <>
              Это двухпутевой массив с горячей заменой SAS-<br className="hidden xl:inline" />модулей ввода-вывода и блоков питания.
              <br className="hidden xl:inline" /> Поддерживает установку до {diskCount} дисков форм-фактора
              <br className="hidden xl:inline" /> {formFactor}&quot;, оснащён Ethernet-управлением и встроенной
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
      )}
      <PartnerLogos items={norsiVariants.brandLogos} />
      <PartnerSplit
        hidePlus
        className="mt-2 md:mt-4 xl:mt-13"
        gridClassName={`${textColor} ${isJbod120 ? "md:grid-cols-[750fr_520fr]" : "md:grid-cols-[793fr_477fr]"} xl:text-[27px] xl:leading-[33.2px]`}
        leftClassName="xl:pr-4"
        rightClassName={isJbod25 || isJbod120 ? "xl:pl-6 xl:pr-3" : undefined}
        cellClassName="xl:px-7.5"
        left={
          <p>
            <span className="font-medium">{name}</span> {overview}
          </p>
        }
        right={
          <div className="flex h-full flex-col justify-between gap-8">
            <p className="text-base md:text-lg xl:text-[19px] xl:leading-[33.2px]">
              {nativeZfs}
            </p>
            <TechnologyLink href="/technology/nativezfs/">Native ZFS ISCRA</TechnologyLink>
          </div>
        }
      />
      <PartnerInfo textClassName={infoClassName}>
        {featuresTitle}
      </PartnerInfo>
      <PartnerTextGrid
        items={features}
        titleClassName={textColor}
        labelClassName={`${textColor} xl:whitespace-pre-line`}
        cellClassName={isJbod25 ? "xl:pr-2 xl:pl-8" : "xl:pr-2.5"}
      />
      <PartnerInfo textClassName={infoClassName}>
        {productsTitle}
      </PartnerInfo>
      <PartnerProducts
        products={norsiVariants.products}
        minprom={norsiVariants.minprom}
        buttonClassName="button-accent-norsi"
        className="[&_.text-color]:text-[#1f1f1f] dark:[&_.text-color]:text-[#a1a1a1]"
      />
      <PartnerInfo textClassName={infoClassName}>{tableTitle}</PartnerInfo>
      <PartnerTable
        rows={[...specifications, registryRow]}
        gridClassName={isJbod25
          ? "grid-cols-[42fr_58fr] md:grid-cols-[400fr_870fr]"
          : "grid-cols-[42fr_58fr] md:grid-cols-[minmax(200px,300fr)_970fr]"
        }
        minWidthClassName="min-w-0"
        cellClassName={`${textColor} min-w-0 items-start px-3 py-5 xl:px-8 xl:py-8.25 text-sm sm:text-base md:text-xl xl:text-[23px] xl:leading-[33.2px] [overflow-wrap:anywhere]`}
        columnClassNames={["font-bold xl:whitespace-pre-line xl:text-2xl xl:leading-[33.2px] xl:pr-7.5", isJbod25 ? "font-light xl:whitespace-pre-line" : "font-light"]}
      />
      <PartnerSplit
        hidePlus
        className="mt-10 md:mt-16 xl:mt-25"
        leftClassName={isJbod120 ? "xl:pr-4" : undefined}
        gridClassName={`${textColor} ${isJbod25 || isJbod120 ? "md:grid-cols-[747fr_523fr]" : "md:grid-cols-[67fr_60fr]"} xl:text-[27px] xl:leading-[33.2px]`}
        cellClassName="xl:px-7.5"
        left={
          <p>
            <span className={isJbod120 ? undefined : "font-medium"}>{name}</span> {diagnostics}
          </p>
        }
        right={
          <div className="flex flex-col gap-8 xl:gap-10">
            <p className={isJbod25 || isJbod120 ? "text-base md:text-lg xl:text-xl xl:leading-[33.2px]" : undefined}>
              {webUi}
            </p>
            {isJbod120 ? (
              <TechnologyLink href="/technology/dittoblocks/#bit-rot">Silent data corruption</TechnologyLink>
            ) : (
              <TechnologyLink href="/technology/fma/">FMA</TechnologyLink>
            )}
          </div>
        }
      />
      <Contact source={`Норси Транс ${name}`} />
    </main>
  );
}
