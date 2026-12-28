import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";
import { AiArgo } from "@/ui/svg";
import SupportGlobe from "@/app/partners/utinet/SupportGlobe";
import { HomeMonitoring } from "./HomeMonitoring";
import { HomeProduct } from "./HomeProduct";
import { architecture, considerations, customerCase, intro, principles, products, scenarios, support } from "./homeContent";
import { homeReveal, textVariants } from "./homeReveal";
import styles from "./home.module.css";

const partners = [
  { name: "Гравитон", file: "graviton", width: 2753, height: 512, displayWidth: 214, href: "/partners/graviton/" },
  { name: "Норси-Транс", file: "norsitrans", width: 2516, height: 512, displayWidth: 203, href: "/partners/norsitrans/" },
  { name: "UTINET", file: "utinet", width: 4096, height: 471, displayWidth: 214, href: "/partners/utinet/" },
  { name: "DEPO Computers", file: "depo", width: 842, height: 512, displayWidth: 94 },
  { name: "AMUR", file: "amur", width: 3073, height: 512, displayWidth: 135, href: "/partners/amur/" },
];

export function HomePartners() {
  return (
    <motion.ul
      {...homeReveal}
      className={`page-container ${styles.partners}`}
      aria-label="Технологические партнёры"
      tabIndex={0}
    >
      {partners.map(({ name, file, width, height, displayWidth, href }) => {
        const image = (
          <Image src={`/main/${file}.png`} width={width} height={height} alt={name} style={{ maxWidth: displayWidth }} className="w-full h-auto" />
        );
        return (
          <motion.li key={name} variants={textVariants}>
            {href ? <Link href={href} className="block transition-transform md:hover:scale-105">{image}</Link> : image}
          </motion.li>
        );
      })}
    </motion.ul>
  );
}

function Heading({ children, id }) {
  return (
    <motion.h2 {...homeReveal} variants={textVariants} id={id} className={`page-container ${styles.heading}`}>
      {children}
    </motion.h2>
  );
}

function Item({ title, text }) {
  return (
    <motion.div variants={textVariants} className={styles.item}>
      <h3 className="xl:whitespace-pre-line">{title}</h3>
      <p className="xl:whitespace-pre-line">{text}</p>
    </motion.div>
  );
}

function CardColumns({ groups, id }) {
  return (
    <motion.section {...homeReveal} aria-labelledby={id} className={`page-container ${styles.cardColumns}`}>
      {groups.map((group) => (
        <div key={group[0].title} className={styles.cell}>
          {group.map((item) => <Item key={item.title} {...item} />)}
        </div>
      ))}
    </motion.section>
  );
}

function Architecture() {
  return (
    <motion.section {...homeReveal} className={`page-container ${styles.band}`} aria-labelledby="development-in-russia">
      <div className={styles.architecture}>
        <div className={styles.aiDiagram}>
          <AiArgo className="w-auto max-w-full h-[230px]" />
        </div>
        <motion.div variants={textVariants} className={styles.activeDiagram}>
          <div className={styles.activeLabels}>
            <span>ACTIVE</span>
            <span>Storage / 1ml IOPS</span>
            <span>ACTIVE</span>
            <Image src="/main/architecture-head.svg" width={437} height={20} alt="" />
          </div>
          <Image src="/main/architecture-lines.svg" width={667} height={79} alt="" className="max-w-full h-auto" />
        </motion.div>
        <div className={styles.cell}><motion.p variants={textVariants} className="xl:whitespace-pre-line">{architecture[0]}</motion.p></div>
        <div className={styles.cell}><motion.p variants={textVariants} className="xl:whitespace-pre-line">{architecture[1]}</motion.p></div>
      </div>
    </motion.section>
  );
}

export function HomeSections() {
  return (
    <>
      <Heading id="data-architecture">Оборудование устаревает. Данные остаются.</Heading>
      <motion.section {...homeReveal} className={`page-container ${styles.band}`} aria-labelledby="data-architecture">
        <div className={styles.asymmetric}>
          <div className={styles.cell}><motion.p variants={textVariants} className={styles.introLead}>{intro[0]}</motion.p></div>
          <div className={styles.cell}>
            <motion.p variants={textVariants}><span className="text-[#ededed]">ARGO.TECH</span> {intro[1]}</motion.p>
          </div>
        </div>
      </motion.section>

      <Heading>Российские программные продукты для хранения и защиты.</Heading>
      <HomeProduct
        product={products[0]}
        href="/storage/iscrastorage/"
        presentation="/iscra/ISCRA_SolutionArchitec_Web_Online_10.pdf"
      />

      <Heading>От отдельных блоков до масштабируемых массивов объектов.</Heading>
      <HomeProduct
        product={products[1]}
        href="/storage/s3storage/"
        presentation="/s3/S3_ARGO.TECH_Web_10.pdf"
      />

      <motion.section {...homeReveal} className={`page-container ${styles.band}`} aria-label="Развитие инфраструктуры хранения">
        <div className={styles.considerations}>
          {considerations.map((item) => <div key={item.title} className={styles.cell}><Item {...item} /></div>)}
        </div>
      </motion.section>

      <Heading id="design-principles">Независимость заложена в архитектуру.</Heading>
      <CardColumns groups={principles} id="design-principles" />

      <Heading>Обновляйте оборудование. Не перестраивайте инфраструктуру.</Heading>
      <HomeMonitoring />

      <Heading id="solutions">Инфраструктура под ваши задачи.</Heading>
      <CardColumns groups={scenarios} id="solutions" />

      <Heading id="customer-case">Нам доверяют критически важные данные.</Heading>
      <motion.section {...homeReveal} className={`page-container ${styles.band}`} aria-labelledby="customer-case">
        <div className={`${styles.asymmetric} ${styles.customerCase}`}>
          <div className={styles.cell}>
            <motion.p variants={textVariants} className="xl:whitespace-pre-line">
              <span className="text-[#ededed]">Объединённая судостроительная корпорация (ОСК)</span> {customerCase[0]}
            </motion.p>
          </div>
          <div className={`${styles.cell} ${styles.caseDetails}`}>
            <motion.p variants={textVariants} className="xl:whitespace-pre-line">{customerCase[1]}</motion.p>
            <motion.a variants={textVariants} href="https://www.cnews.ru/news/line/2025-08-22_argotech_vnedrila_shd_v_obedinennuyu" target="_blank" rel="noopener noreferrer" className="button button-primary inline-flex items-center justify-center">
              C NEWS
              <Image src="/main/case.svg" width={19} height={19} alt="" />
            </motion.a>
          </div>
        </div>
      </motion.section>

      <Heading id="development-in-russia">
        <strong className="font-medium">Вся разработка в России.</strong>{" "}
        <span className="font-light text-[#a1a1a1]">
          Нет зависимости, нет риска отзыва поддержки, нет риска<br className="hidden xl:inline" />{" "}
          «отключения» продукта.
        </span>
      </Heading>
      <Architecture />

      <motion.section {...homeReveal} className={`page-container ${styles.band}`} aria-labelledby="home-support">
        <div className={styles.support}>
          <div className={styles.cell}>
            <motion.p variants={textVariants} className={styles.eyebrow}>{support[0]}</motion.p>
            <motion.h2 variants={textVariants} id="home-support" className={styles.displayTitle}>{support[1]}</motion.h2>
            <motion.p variants={textVariants} className={styles.supportLead}>{support[2]}</motion.p>
          </div>
          <div className={styles.supportDetails}>
            <motion.p variants={textVariants} className={`${styles.cell} font-normal xl:whitespace-pre-line`}>{support[3]}</motion.p>
            <motion.div variants={textVariants} className={styles.cell}><SupportGlobe /></motion.div>
            <motion.p variants={textVariants} className={`${styles.cell} xl:whitespace-pre-line`}>{support[4]}</motion.p>
          </div>
        </div>
      </motion.section>
    </>
  );
}
