import { norsiProductsVariants, ogImage } from "@/config";
import JbodPage from "../JbodPage";

const title = "Дисковый массив Норси Транс JBOD-25 | ARGO.TECH";
const description =
  "JBOD-25 — двухпутевой массив с горячей заменой SAS-модулей ввода-вывода и блоков питания. Поддерживает установку до 25 дисков форм-фактора 2.5″.";
const canonical = "/partners/norsitrans/jbod-25/";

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
    images: [ogImage("jbod-25")],
  },
};

export default function NorsiJbod25() {
  return (
    <JbodPage
      diskCount={25}
      formFactor="2.5"
      registryUrl="https://tovarminpro.online/extract/65616"
      {...norsiProductsVariants.jbod25}
      overview={
        <>
          используется как расширение ёмкости и производительности
          <br className="hidden xl:inline" /> для СХД, а также как элемент отказоустойчивых SAS-топологий.
          <br className="hidden xl:inline" /> Он совместим с жёсткими дисками и SSD Western Digital, Seagate и
          <br className="hidden xl:inline" /> Toshiba ёмкостью от 1 до 8 ТБ (интерфейс SAS/SATA, скорость 6G/12G).
          <br className="hidden xl:inline" /> Массив внесён в реестр промышленной продукции Минпромторга
          <br className="hidden xl:inline" /> России (оборудование 1 уровня) и предназначен для построения
          <br className="hidden xl:inline" /> отказоустойчивых SAS-топологий в системах хранения данных,
          <br className="hidden xl:inline" /> включая All-Flash конфигурации.
        </>
      }
      nativeZfs={
        <>
          Native ZFS в ISCRA STORAGE работает с каждым из 25 дисков
          <br className="hidden xl:inline" /> JBOD-25 как с отдельным устройством, собирая из них vdev
          <br className="hidden xl:inline" /> RAID-Z2, RAID-Z3 или зеркала. Это позволяет строить
          <br className="hidden xl:inline" /> как ёмкие, так и высокопроизводительные All-Flash
          <br className="hidden xl:inline" /> конфигурации на базе SFF-полки
        </>
      }
      featuresTitle="Норси Транс: платформа, которая не подводит"
      productsTitle={
        <>
          Норси Транс: <span className="accent-norsi">надёжная платформа для ваших данных</span>
        </>
      }
      tableTitle={
        <>
          <span className="accent-norsi font-light">Основные характеристики:</span> JBOD 25
        </>
      }
      diagnostics={
        <>
          использует диагностику отказов ISCRA
          <br className="hidden xl:inline" /> STORAGE. Подсистема FMA получает события от дисков, HBA
          <br className="hidden xl:inline" /> и транспорта, определяет неисправный компонент (FRU)
          <br className="hidden xl:inline" /> и при необходимости изолирует его, подключает hot spare
          <br className="hidden xl:inline" /> и уведомляет администратора по e-mail, SNMP и syslog.
          <br className="hidden xl:inline" /> Это особенно важно для полок: ошибка может быть не в диске,
          <br className="hidden xl:inline" /> а в кабеле, экспандере или backplane.
        </>
      }
      webUi={
        <>
          Наглядность. WebUI показывает диски по шасси и слотам,
          <br className="hidden xl:inline" /> их характеристики и принадлежность пулам, что помогает
          <br className="hidden xl:inline" /> при проверке конфигурации, расширении и сервисных
          <br className="hidden xl:inline" /> работах. FMA предсказывает сбои, а не только реагирует.
          <br className="hidden xl:inline" /> Изолирует неисправные компоненты без участия
          <br className="hidden xl:inline" /> администратора.
        </>
      }
    />
  );
}
