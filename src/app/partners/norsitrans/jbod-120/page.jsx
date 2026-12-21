import { norsiProductsVariants, ogImage } from "@/config";
import { PartnerProductHero } from "@/sections";
import JbodPage from "../JbodPage";

const title = "Дисковый массив Норси Транс JBOD-120 | ARGO.TECH";
const description =
  "JBOD-120 — дисковая полка повышенной плотности 4U для масштабируемых СХД. Поддерживает до 120 HDD/SSD и подключается по SAS 12 Gb/s через порты miniSAS HD (SFF-8644).";
const canonical = "/partners/norsitrans/jbod-120/";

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
    images: [ogImage("jbod-120")],
  },
};

export default function NorsiJbod120() {
  return (
    <JbodPage
      diskCount={120}
      registryUrl="https://gisp.gov.ru/pp719v2/pub/prod/"
      {...norsiProductsVariants.jbod120}
      hero={
        <PartnerProductHero
          title={"Дисковый массив\nНорси Транс JBOD-120"}
          titleClassName="text-[#1f1f1f] dark:text-[#ededed] normal-case"
          subtitle={
            <>
              Дисковая полка повышенной плотности в форм-<br className="hidden xl:inline" />факторе 4U, предназначенная для построения
              <br className="hidden xl:inline" /> масштабируемых систем хранения данных с самым
              <br className="hidden xl:inline" /> большим количеством накопителей
              <br className="hidden xl:inline" /> в одном корпусе на рынке хранения в России.
            </>
          }
          subtitleClassName="text-[#1f1f1f] dark:text-[#ededed] font-light"
          image={{ src: "/norsitrans/jbod120-hero-dark.png", width: 676, height: 412 }}
          imageLight={{ src: "/norsitrans/jbod120-hero-light.png", width: 676, height: 412 }}
          imageClassName="md:mx-auto md:w-full md:max-w-[535px]"
          serverOffset={{ x: 70, y: 80, right: 71 }}
        />
      }
      overview={
        <>
          дисковая полка повышенной плотности 4U
          <br className="hidden xl:inline" /> для масштабируемых СХД. Поддерживает до 120 HDD/SSD
          <br className="hidden xl:inline" /> и подключается по SAS 12 Gb/s через порты miniSAS HD
          <br className="hidden xl:inline" /> (SFF-8644). Решение для задач, где нужны большая ёмкость,
          <br className="hidden xl:inline" /> компактность в стойке и централизованное подключение дискового
          <br className="hidden xl:inline" /> пространства к серверу или контроллеру.
        </>
      }
      nativeZfs={
        <>
          Native ZFS в ISCRA STORAGE работает с дисками JBOD-120
          <br className="hidden xl:inline" /> из которых формируются многочисленные vdev&apos;ы (RAID-Z2,
          <br className="hidden xl:inline" /> RAID-Z3 или зеркала). Такая архитектура позволяет безопасно
          <br className="hidden xl:inline" /> масштабировать ёмкость и производительность: каждый vdev
          <br className="hidden xl:inline" /> добавляет свои IOPS и пропускную способность, а отказ диска
          <br className="hidden xl:inline" /> в одном vdev не ставит под угрозу весь пул.
        </>
      }
      featuresTitle={
        <span className="dark:font-medium">
          Норси Транс: <span className="accent-norsi">технологии, которым доверяют</span>
        </span>
      }
      productsTitle={
        <span className="dark:font-medium">
          <span className="accent-norsi">120 дисков в одном корпусе:</span> масштаб без компромиссов
        </span>
      }
      tableTitle={
        <>
          <span className="dark:text-[#007aff]">Основные характеристики:</span> JBOD 120
        </>
      }
      diagnostics={
        <>
          вмещает до 120 дисков, и чем их больше, тем выше риск
          <br className="hidden xl:inline" /> bit rot — незаметного искажения данных на носителе.
          <br className="hidden xl:inline" /> Обычный RAID-контроллер этого не видит: он проверяет чётность,
          <br className="hidden xl:inline" /> но не целостность самих данных.
          <br className="hidden xl:inline" /> Native ZFS в ISCRA STORAGE хранит контрольную сумму для каждого
          <br className="hidden xl:inline" /> блока и проверяет её при каждом чтении. Фоновый scrub регулярно
          <br className="hidden xl:inline" /> проходит по всем блокам пула и выявляет повреждения до того,
          <br className="hidden xl:inline" /> как к ним обратится приложение.
        </>
      }
      webUi={
        <>
          При чтении Native ZFS не отдаёт повреждённые данные,
          <br className="hidden xl:inline" /> а берёт корректную копию с другого диска и исправляет блок
          <br className="hidden xl:inline" /> на лету. Поэтому 120 дисков в JBOD-120 это не риск,
          <br className="hidden xl:inline" /> а ёмкость под защитой Native ZFS.
        </>
      }
    />
  );
}
