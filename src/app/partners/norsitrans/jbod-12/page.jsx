import { norsiProductsVariants, ogImage } from "@/config";
import JbodPage from "../JbodPage";

const title = "Дисковый массив Норси Транс JBOD-12 | ARGO.TECH";
const description =
  "JBOD-12 — двухпутевой массив с горячей заменой SAS-модулей ввода-вывода и блоков питания. Поддерживает установку до 12 дисков форм-фактора 3.5″.";
const canonical = "/partners/norsitrans/jbod-12/";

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

export default function NorsiJbod12() {
  return (
    <JbodPage
      diskCount={12}
      formFactor="3.5"
      registryUrl="https://tovarminpro.online/extract/466782"
      {...norsiProductsVariants.jbod12}
      overview={
        <>
          используется как расширение ёмкости для СХД и как элемент
          <br className="hidden xl:inline" /> отказоустойчивых SAS-топологий.
          <br className="hidden xl:inline" /> Он совместим с жёсткими дисками Western Digital, Seagate и Toshiba
          <br className="hidden xl:inline" /> ёмкостью до 22 ТБ (интерфейс SAS/SATA, скорость 6G/12G).
          <br className="hidden xl:inline" /> Массив внесён в реестр промышленной продукции Минпромторга России
          <br className="hidden xl:inline" /> и предназначен для построения отказоустойчивых SAS-топологий
          <br className="hidden xl:inline" /> в системах хранения данных.
        </>
      }
      nativeZfs={
        <>
          Файловая система Native ZFS ISCRA STORAGE видит
          <br className="hidden xl:inline" /> каждый из 12 дисков как отдельное устройство и собирает
          <br className="hidden xl:inline" /> из них vdev(виртуальные устройства) например, RAID-Z2
          <br className="hidden xl:inline" /> или зеркала.
        </>
      }
      featuresTitle={
        <>
          <span className="accent-norsi">Простота обслуживания</span> — горячая замена SAS-модулей и питания
        </>
      }
      productsTitle={
        <>
          Норси Транс: <span className="accent-norsi">платформа, на которой данные чувствуют себя в безопасности</span>
        </>
      }
      tableTitle="Основные характеристики: JBOD 12"
      diagnostics={
        <>
          использует подсистему диагностики отказов
          <br className="hidden xl:inline" /> ISCRA STORAGE. FMA получает события от дисков, HBA
          <br className="hidden xl:inline" /> и транспорта, определяет неисправный компонент (FRU)
          <br className="hidden xl:inline" /> и при необходимости изолирует его, подключает hot spare
          <br className="hidden xl:inline" /> и уведомляет администратора по e-mail, SNMP и syslog.
          <br className="hidden xl:inline" /> Для дисковых полок это особенно важно: причина сбоя
          <br className="hidden xl:inline" /> может быть не в самом диске, а в кабеле, экспандере
          <br className="hidden xl:inline" /> или backplane.
        </>
      }
      webUi={
        <>
          Наглядность WebUI: диски отображаются по шасси
          <br className="hidden xl:inline" /> и слотам, с характеристиками и привязкой к пулам
          <br className="hidden xl:inline" /> — это упрощает проверку конфигурации, расширение
          <br className="hidden xl:inline" /> и сервисные работы. FMA предсказывает сбои,
          <br className="hidden xl:inline" /> а не только реагирует на них, и изолирует
          <br className="hidden xl:inline" /> неисправные компоненты без участия
          <br className="hidden xl:inline" /> администратора
        </>
      }
    />
  );
}
