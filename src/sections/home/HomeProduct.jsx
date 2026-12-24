"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/utils";
import { homeReveal, textVariants } from "./homeReveal";
import styles from "./home.module.css";

const categories = ["Функции", "Совместимость", "Преимущества"];

function ProductRows({ rows }) {
  const [activeRow, setActiveRow] = useState(0);
  const listRef = useRef(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const row = list.children[activeRow];

    function positionHighlight() {
      list.style.setProperty("--highlight-y", `${row.offsetTop}px`);
      list.style.setProperty("--highlight-height", `${row.getBoundingClientRect().height}px`);
    }

    positionHighlight();
    const observer = new ResizeObserver(positionHighlight);
    observer.observe(list);
    observer.observe(row);
    return () => observer.disconnect();
  }, [activeRow]);

  return (
    <ol
      ref={listRef}
      className={cn(styles.productRows, styles.trackingRows)}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setActiveRow(0);
      }}
    >
      {rows.map(({ label, emphasis, bold }, index) => (
        <li
          key={label}
          data-emphasis={emphasis}
          data-highlight={activeRow === index}
          style={{ "--row-order": index }}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setActiveRow(index);
          }}
        >
          {bold ? <strong>{label}</strong> : <span>{label}</span>}
        </li>
      ))}
    </ol>
  );
}

export function HomeProduct({ product, href, presentation }) {
  const { id, title, copy, features, compatibility, advantages } = product;
  const [category, setCategory] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const tabList = useRef(null);
  const name = title.replace(/ OS$/, "");
  const rowsByCategory = [
    features.map((label, index) => ({ label, emphasis: index === 3 || index === 7 })),
    compatibility.map((label) => ({ label })),
    advantages.map(({ label, emphasis }) => ({ label, emphasis, bold: emphasis })),
  ];

  function selectCategory(index) {
    if (index === category) return;
    setHasSwitched(true);
    setCategory(index);
  }

  function handleTabKey(event) {
    const last = categories.length - 1;
    const steps = { ArrowRight: (category + 1) % categories.length, ArrowLeft: category === 0 ? last : category - 1, Home: 0, End: last };
    const next = steps[event.key];
    if (typeof next !== "number") return;

    event.preventDefault();
    selectCategory(next);
    tabList.current.querySelectorAll("button")[next].focus();
  }

  return (
    <motion.section {...homeReveal} className={`page-container ${styles.band} ${styles.product}`} aria-labelledby={`${id}-title`}>
      <div className={cn(styles.cell, styles.productDescription)}>
        <motion.h3 variants={textVariants} id={`${id}-title`} className={styles.productTitle}>{title}</motion.h3>
        <motion.p variants={textVariants} className={styles.productLead}>{copy[0]}</motion.p>
        <motion.p variants={textVariants} className={cn(styles.productCopy, "xl:whitespace-pre-line")}>{copy[1]}</motion.p>
        <motion.p variants={textVariants} className={cn(styles.productCopy, "xl:whitespace-pre-line")}>
          <strong className="font-normal text-[#ededed]">{name}</strong> {copy[2]}
        </motion.p>
      </div>

      <motion.div variants={textVariants} className={styles.productDetails}>
        <div className={styles.productTable} data-product={id}>
          <div
            className={styles.productTabs}
            style={{ "--active-tab": category }}
            ref={tabList}
            role="tablist"
            aria-label={title}
            onKeyDown={handleTabKey}
          >
            {categories.map((label, index) => (
              <button
                key={label}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-controls={`${id}-overview-${index}`}
                aria-selected={index === category}
                tabIndex={index === category ? 0 : -1}
                onClick={() => selectCategory(index)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className={styles.productPanels} data-switched={hasSwitched}>
            {rowsByCategory.map((rows, index) => {
              const active = index === category;
              return (
                <div
                  key={categories[index]}
                  id={`${id}-overview-${index}`}
                  role="tabpanel"
                  aria-labelledby={`${id}-tab-${index}`}
                  aria-hidden={!active}
                  className={styles.productPanel}
                  tabIndex={active ? 0 : -1}
                >
                  <ProductRows key={String(active)} rows={rows} />
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.productActions}>
          <a href={presentation} target="_blank" rel="noopener noreferrer" className="button button-primary inline-flex items-center">
            <Image src="/main/presentation.svg" width={20} height={19} alt="" />
            Презентация
          </a>
          <Link href={href} className="button button-primary inline-flex items-center">
            {name}
            <Image src={`/main/${id}.svg`} width={19} height={19} alt="" />
          </Link>
        </div>
      </motion.div>
    </motion.section>
  );
}
