"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/utils";
import { Button, Logo } from "@/ui";

export const MobileMenu = ({ items, open, onClick }) => {
  const pathname = usePathname();
  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const linkClassName = (href) =>
    cn(
      "font-sans",
      isActive(href)
        ? "text-black dark:text-white"
        : "text-zinc-600 dark:text-zinc-400",
    );

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 bg-black/50 dark:bg-black/80 transition-opacity min-[840px]:hidden",
          open
            ? "backdrop-opacity-100 overflow-y-hidden"
            : "opacity-0 pointer-events-none",
        )}
        onClick={onClick}
      />
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-4/5 max-w-sm py-4 px-2 flex flex-col justify-between bg-white dark:bg-black shadow-xl min-[840px]:hidden transform transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
        inert={!open}
      >
        <div className="flex shrink-0 items-center justify-between gap-2">
          <Logo className="w-30" />
          <Button variant="secondary" onClick={onClick} className="border-none">
            <X />
          </Button>
        </div>
        <nav className="flex flex-col items-center gap-4 overflow-y-auto">
          {items.map((item) =>
            item.children?.length ? (
              <details key={item.label} className="group w-full">
                <summary
                  className={cn(
                    "flex cursor-pointer list-none items-center justify-center gap-2 py-2 [&::-webkit-details-marker]:hidden",
                    linkClassName(item.href),
                  )}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 transition-transform group-open:rotate-180"
                  />
                </summary>
                <ul className="flex flex-col items-center gap-3 px-2 py-2">
                  {item.href.trim() && (
                    <li>
                      <Link
                        href={item.href}
                        className={cn("block text-sm", linkClassName(item.href))}
                        onClick={onClick}
                      >
                        Обзор раздела
                      </Link>
                    </li>
                  )}
                  {item.children.map((child, index) => (
                    <li key={`${child.label}-${index}`}>
                      <Link
                        href={child.href}
                        className={cn("block text-sm", linkClassName(child.href))}
                        onClick={onClick}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={cn("py-2", linkClassName(item.href))}
                onClick={onClick}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <Link href="/contacts" className="button button-secondary inline-flex shrink-0 items-center justify-center" onClick={onClick}>
          Контакты
        </Link>
      </div>
    </>
  );
};
