"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { monitoring } from "./homeContent";
import { homeReveal, textVariants } from "./homeReveal";
import styles from "./home.module.css";

const graphLayers = [
  { name: "requests", width: 4401, height: 318 },
  { name: "cache", width: 4400, height: 300 },
  { name: "errors", width: 4400, height: 300 },
];

const indicators = [
  { name: "iSCSI LU", tone: "cyan", x: 70, y: 146 },
  { name: "iSCSI LU", tone: "cyan", x: 774, y: 175 },
  { name: "IOPS", tone: "green", x: 107, y: 23 },
  { name: "IOPS", tone: "green", x: 959, y: 23 },
  { name: "L1/L2", tone: "blue", x: 221, y: 246 },
  { name: "L1/L2", tone: "blue", x: 762, y: 251 },
];

export function HomeMonitoring() {
  const chart = useRef(null);
  const visible = useInView(chart);

  return (
    <motion.section {...homeReveal} className={`page-container ${styles.band}`} aria-labelledby="home-monitoring">
      <div className={styles.monitoring}>
        <div className={styles.cell}>
          <motion.p variants={textVariants} className={styles.eyebrow}>{monitoring[0]}</motion.p>
          <motion.h3 variants={textVariants} id="home-monitoring" className={styles.displayTitle}>{monitoring[1]}</motion.h3>
        </div>
        <motion.p variants={textVariants} className={`${styles.cell} ${styles.monitoringCopy}`}>{monitoring[2]}</motion.p>
      </div>
      <motion.div variants={textVariants} ref={chart} className={styles.chart} data-playing={visible} aria-hidden="true">
        {graphLayers.map(({ name, width, height }) => (
          <Image
            key={name}
            src={`/main/monitoring-${name}.svg`}
            width={width}
            height={height}
            alt=""
            className={styles.chartLayer}
            data-layer={name}
          />
        ))}
        {indicators.map(({ name, tone, x, y }) => (
          <span
            key={x}
            className={styles.chartLabel}
            data-tone={tone}
            style={{ left: `${(x / 1270) * 100}%`, top: `${(y / 300) * 100}%` }}
          >
            {name}
          </span>
        ))}
      </motion.div>
    </motion.section>
  );
}
