"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useOrderForm } from "@/components";
import { Button } from "@/ui";
import { homeReveal, itemVariants, textVariants } from "./homeReveal";
import styles from "./home.module.css";

const messages = [
  {
    label: "Сохраняй данные.",
    description: "Чтобы важное оставалось целым, защищённым и доступным.",
  },
  {
    label: "Управляй будущим.",
    description: "Чтобы технологии открывали возможности, а не создавали ограничения.",
  },
];

const triangleStates = [
  { name: "white", width: 228, height: 214 },
  { name: "red", width: 228, height: 214 },
  { name: "blue", width: 170, height: 156 },
];

const isDesktopHero = () => window.matchMedia("(min-width: 1024px)").matches;

export function Hero() {
  const { open } = useOrderForm();
  const [active, setActive] = useState(-1);
  const pointerType = useRef("");

  return (
    <motion.section {...homeReveal} className={`page-container ${styles.hero}`}>
      <div className={styles.heroIntro}>
        <motion.h1 variants={textVariants} className="font-normal text-[#ededed]">
          Всё для надёжного
          <br />
          хранения данных.
        </motion.h1>
        <motion.div variants={itemVariants} className={styles.heroActions}>
          <Button variant="primary" onClick={() => open("Главная")}>
            Связаться
          </Button>
          <a
            href="/documents/SALE_ARGO.TECH.pdf"
            className="button button-secondary inline-flex items-center justify-center"
            target="_blank"
            rel="noopener noreferrer"
          >
            Презентация
          </a>
        </motion.div>
      </div>

      <motion.div variants={textVariants} aria-hidden="true">
        <div className={styles.triangle}>
          {triangleStates.map(({ name, width, height }, index) => (
            <Image
              key={name}
              src={`/main/triangle-${name}.svg`}
              width={width}
              height={height}
              alt=""
              loading="eager"
              data-state={name}
              data-visible={active + 1 === index}
            />
          ))}
        </div>
      </motion.div>

      <motion.div variants={textVariants} className={styles.messages} onKeyDown={(event) => {
        if (event.key === "Escape") setActive(-1);
      }}>
        {messages.map(({ label, description }, index) => {
          const expanded = active === index;
          return (
            <div
              key={label}
              className={styles.message}
              data-expanded={expanded}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && isDesktopHero()) setActive(index);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && isDesktopHero()) setActive(-1);
              }}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`home-message-${index}`}
                onPointerDown={(event) => {
                  pointerType.current = event.pointerType;
                }}
                onFocus={(event) => {
                  if (!pointerType.current && event.currentTarget.matches(":focus-visible")) {
                    setActive(index);
                  }
                }}
                onBlur={() => {
                  if (!pointerType.current) setActive(-1);
                }}
                onPointerCancel={() => {
                  pointerType.current = "";
                }}
                onClick={(event) => {
                  if (event.detail > 0 && pointerType.current === "mouse" && isDesktopHero()) setActive(index);
                  else setActive((current) => current === index ? -1 : index);
                  pointerType.current = "";
                }}
              >
                {label}
              </button>
              <span
                id={`home-message-${index}`}
                className={styles.messageDetail}
                aria-hidden={!expanded}
              >
                {" "}{description}
              </span>
            </div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
