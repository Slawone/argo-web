"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { cn } from "@/utils";
import { DesktopMenu, MobileMenu } from "@/components";
import { Button, Logo } from "@/ui";
import ThemeToggle from "@/ui/theme-toggle";

const navItems = [
  {
    label: "Хранение",
    href: "/storage",
    children: [
      { label: "ISCRA STORAGE", href: "/storage/iscrastorage" },
      { label: "S3 STORAGE", href: "/storage/s3storage" },
    ],
  },
  {
    label: "Технологии",
    href: " ",
    children: [
      { label: "Калькулятор", href: "/calculator/" },
      { label: "Фундамент", href: "/technology/nativezfs/" },
      { label: "Отказоустойчивость", href: "/technology/raid-z/" },
      { label: "Эффективность", href: "/technology/raid-z1/" },
      { label: "Надёжность", href: "/technology/raid-z2/" },
      { label: "Сверхнадёжность", href: "/technology/raid-z3/" },
      { label: "Целостность", href: "/technology/dittoblocks/" },
      { label: "Согласованность", href: "/technology/atomicsnapshot/" },
      { label: "Самодиагностика", href: "/technology/fma/" },
      { label: "Безопасность", href: "/technology/crow/" },
      { label: "Клонирование", href: "/technology/writableclone/" },
      { label: "Совместимость", href: "/storage/iscrastorage/hcl/" },
      { label: "Атомарность", href: "/technology/uberblock/" },
      { label: "Гранулярность", href: "/technology/dataset/" },
      { label: "Модульность", href: "/technology/vdev/" },
      { label: "Ускорение", href: "/technology/writableclone/" },
      { label: "Доступность", href: "/technology/nfs/" },
      { label: "Адаптивность", href: "/technology/mrumfu/" },
      { label: "Масштабируемость", href: "/technology/pool/" },
      { label: "Быстродействие", href: "/technology/arc/" },
    ],
  },
  { 
    label: "Партнеры", 
    href: "/partners", 
    children: [
      {
        label: "Гравитон",
        href: "/partners/graviton/",
      },
      {
        label: "Норси Транс",
        href: "/partners/norsitrans/",
      },
      {
        label: "Ютинет",
        href: "/partners/utinet/",
      },
    ] 
  },
  { label: "О компании", href: "/about" },
  { label: "Блог", href: "/blog" },
  // { label: "Документация", href: "/documentation" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 840px)");
    const handleViewportChange = (event) => {
      if (event.matches) setOpen(false);
    };

    desktopViewport.addEventListener("change", handleViewportChange);
    return () =>
      desktopViewport.removeEventListener("change", handleViewportChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    handleScroll(); // инициализация
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "bg-white dark:bg-black text-black dark:text-zinc-50 sticky top-0 z-50 h-20 w-full",
        scrolled
          ? "border-b border-b-solid border-b-black/8 dark:border-b-white/14"
          : "border-b-0 shadow-none",
      )}
    >
      <div className="flex page-container h-full gap-10 items-center">
        <Link href={"/"}>
          <Logo />
        </Link>
        <DesktopMenu items={navItems} />
        <div className="flex-center gap-2 ml-auto">
          <Link
            href="/contacts"
            className="button button-secondary hidden items-center min-[840px]:flex"
          >
            Контакты
          </Link>
          <Button
            variant="secondary"
            className="min-[840px]:hidden border-none"
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </Button>
          <ThemeToggle />
        </div>
      </div>

      <MobileMenu items={navItems} open={open} onClick={() => setOpen(!open)} />
    </header>
  );
}
