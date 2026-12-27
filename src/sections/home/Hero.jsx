"use client";

import { useEffect, useRef, useState } from "react";
import { TriangleGlow } from "./TriangleGlow";
import { motion } from "framer-motion";
import { useOrderForm } from "@/components";
import { Button } from "@/ui";
import { homeReveal, itemVariants, textVariants } from "./homeReveal";
import styles from "./home.module.css";

const messages = [
  { label: "Сохраняй данные.", description: "Чтобы важное оставалось целым, защищённым и доступным." },
  { label: "Управляй будущим.", description: "Чтобы технологии открывали возможности, а не создавали ограничения." },
];

const isDesktopHero = () => window.matchMedia("(min-width: 1024px)").matches;
const triangleEdges = [
  { color: "red", start: [45.365, 0], end: [90, 84] },
  { color: "blue", start: [90, 84], end: [0, 84] },
  { color: "white", start: [0, 84], end: [45.365, 0] },
];

function trackTriangleEdges(event, triangle) {
  if (!triangle) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) * 90 / bounds.width;
  const y = (event.clientY - bounds.top) * 84 / bounds.height;
  const weights = triangleEdges.map(({ start: [sx, sy], end: [ex, ey] }) => {
    const dx = ex - sx;
    const dy = ey - sy;
    const fraction = Math.max(0, Math.min(1, ((x - sx) * dx + (y - sy) * dy) / (dx * dx + dy * dy)));
    return Math.exp(-Math.hypot(x - sx - fraction * dx, y - sy - fraction * dy) / 22);
  });
  const maxWeight = Math.max(...weights);
  triangleEdges.forEach(({ color }, index) => {
    triangle.style.setProperty(`--glow-${color}`, (0.08 + 0.92 * weights[index] / maxWeight).toFixed(3));
  });
}

export function Hero() {
  const { open } = useOrderForm();
  const [active, setActive] = useState(-1);
  const [triangleHovered, setTriangleHovered] = useState(false);
  const [spotlightEnabled, setSpotlightEnabled] = useState(false);
  const triangleRef = useRef(null);
  const spotlightActive = triangleHovered || (spotlightEnabled && active === -1);
  const pointerType = useRef("");
  const messagesRef = useRef(null);

  useEffect(() => {
    if (!messagesRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const { target, contentRect } of entries) {
        target.parentElement.style.setProperty("--message-height", `${contentRect.height}px`);
      }
    });
    for (const message of messagesRef.current.children) observer.observe(message.firstElementChild);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.section {...homeReveal} className={`page-container ${styles.hero}`}>
      <div className={styles.heroIntro}>
        <motion.h1 variants={textVariants} className="font-normal text-[#ededed]">
          Всё для надёжного<br />хранения данных.
        </motion.h1>
        <motion.div variants={itemVariants} className={styles.heroActions}>
          <Button variant="primary" onClick={() => open("Главная")}>Связаться</Button>
          <a href="/documents/SALE_ARGO.TECH.pdf" className="button button-secondary inline-flex items-center justify-center" target="_blank" rel="noopener noreferrer">Презентация</a>
        </motion.div>
      </div>
      <motion.div variants={textVariants}>
        <div ref={triangleRef} className={styles.triangle} data-glow={active === 0 ? "red" : active === 1 ? "blue" : "white"} data-spotlight={spotlightActive}>
          <TriangleGlow triangleRef={triangleRef} />
          <button type="button" className={styles.triangleTrigger} aria-label="Подсветка треугольника" aria-pressed={spotlightEnabled && active === -1}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              trackTriangleEdges(event, triangleRef.current);
              setSpotlightEnabled(false);
              setTriangleHovered(true);
            }}
            onPointerMove={(event) => { if (event.pointerType === "mouse") trackTriangleEdges(event, triangleRef.current); }}
            onPointerLeave={() => setTriangleHovered(false)}
            onClick={() => {
              if (triangleHovered) return;
              setSpotlightEnabled(!(spotlightEnabled && active === -1));
              setActive(-1);
            }}
            onKeyDown={(event) => { if (event.key === "Escape") setSpotlightEnabled(false); }}
          />
        </div>
      </motion.div>
      <motion.div ref={messagesRef} data-active={active >= 0} variants={textVariants} className={styles.messages} onKeyDown={(event) => { if (event.key === "Escape") setActive(-1); }}>
        {messages.map(({ label, description }, index) => {
          const expanded = active === index;
          return (
            <div key={label} className={styles.message} data-expanded={expanded}
              onPointerEnter={(event) => { if (event.pointerType === "mouse" && isDesktopHero()) setActive(index); }}
              onPointerLeave={(event) => { if (event.pointerType === "mouse" && isDesktopHero()) setActive(-1); }}>
              <div className={styles.messageBody}>
                <button type="button" aria-expanded={expanded} aria-controls={`home-message-${index}`}
                  onPointerDown={(event) => { pointerType.current = event.pointerType; }}
                  onFocus={(event) => { if (!pointerType.current && event.currentTarget.matches(":focus-visible")) setActive(index); }}
                  onBlur={() => { if (!pointerType.current) setActive(-1); }}
                  onPointerCancel={() => { pointerType.current = ""; }}
                  onClick={(event) => {
                    if (event.detail > 0 && pointerType.current === "mouse" && isDesktopHero()) setActive(index);
                    else setActive((current) => current === index ? -1 : index);
                    pointerType.current = "";
                  }}>
                  {label}
                </button>
                <span id={`home-message-${index}`} className={styles.messageDetail} aria-hidden={!expanded}>{" "}{description}</span>
              </div>
            </div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
