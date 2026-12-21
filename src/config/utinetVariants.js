const logos = [
  { src: "/utinet/mincifry.svg", width: 240, height: 33, label: "Минцифры" },
  { src: "/utinet/isp.png", width: 60, height: 61, label: "ИСП" },
  { src: "/utinet/minprom.svg", width: 205, height: 49, label: "Минпромторг России" },
  { src: "/utinet/made-in-russia.svg", width: 146, height: 44, label: "Сделано в России" },
].map((logo) => ({ ...logo, className: "invert dark:invert-0" }));

const minprom = { light: "/utinet/badge.svg", dark: "/utinet/badge.svg" };

const products = [
  {
    series: "4000",
    title: "Двухконтроллерная Система Хранения\nUTINET Prostor 4000: (4132T; 4084T; 4048T;\n4132T; 4084A; 4048A; 4024A; 4024T)",
  },
  {
    series: "6000",
    title: "Двухконтроллерная Система Хранения\nUTINET Prostor 6000: (6024B; 6048B;\n6132B; 6084B)",
  },
  {
    series: "8000",
    title: "Двухконтроллерная Система Хранения\nPROSTOR 8000: (8024B)",
  },
].map(({ title, series }) => ({
  title,
  minprom: true,
  image: {
    light: `/utinet/${series}-light.png`,
    dark: `/utinet/${series}.png`,
    className: series === "6000"
      ? "w-full h-auto aspect-324/163 object-fill"
      : "w-full h-auto aspect-324/163 object-cover",
  },
}));

const benefits = [
  {
    title: "Полная импортонезависимость и соответствие КИИ",
    label:
      "Prostor, Glovirt и ISCRA STORAGE российские разработки, включённые\nв реестры Минпромторга и Минцифры. Это позволяет строить\nинфраструктуру, полностью соответствующую Постановлению № 1746\nи требованиям объектов КИИ, госорганов и оборонного сектора.",
  },
  {
    title: "Отказоустойчивость уровня Enterprise",
    label:
      "ISCRA STORAGE используется как целевое хранилище для резервных копий,\nа встроенные средства Glovirt позволяют настроить автоматическое\nрезервное копирование по расписанию.",
  },
  {
    title: "Готовность к VDI и современным рабочим местам",
    label:
      "В составе Glovirt встроенный VDI и поддержка vGPU. Вместе с ISCRA\nSTORAGE платформа образует готовое решение для виртуальных рабочих\nмест, инженерных станций и графических нагрузок. Сторонние средства\nвиртуализации десктопов не требуются — всё включено в экосистему.",
  },
  {
    title: "Производительность и гибкость",
    label:
      "UTINET и ARGO.TECH создают единую управляемую среду, объединяя\nвычисления, хранение и сеть. Платформа совместима с KVM, Linux-\nи Windows-приложениями, а также поддерживает протоколы FC, iSCSI и NFS.",
  },
];

const protection = [
  {
    title: "Диагностика отказов строится на FMA",
    label:
      "FMA в UTINET Prostor 4000 с ISCRA STORAGE собирает телеметрию\nи ошибки по всей системе, коррелирует их, диагностирует и изолирует\nпроблемный компонент автоматически.",
  },
  {
    title: "Ваши данные проверяются",
    label:
      "Система сама находит и исправляет скрытые повреждения, о которых\nвы бы не узнали до момента, когда данные понадобятся.",
  },
  {
    title: "Платите за хранение, а не за лицензии на функции",
    label:
      "UTINET Prostor 4000 с ISCRA STORAGE: снапшоты, клонирование, сжатие\nи защита данных уже входят в решение, а производительность\nнастраивается под ваши задачи.",
  },
];

export const utinetVariants = { logos, minprom, products, benefits, protection };
