"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { YM_ID } from "@/config";
import { CONSENT_EVENT } from "./ConsentProvider";

const METRIKA_HOST = "argo.tech";
const subscribe = () => () => {};
const getServerSnapshot = () => false;
const getClientSnapshot = () => window.location.hostname === METRIKA_HOST;

export const Metrika = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // Static exports also run on local and preview hosts. Enable tracking only
  // after hydration, when the actual browser hostname is available.
  const enabled = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    if (
      !enabled ||
      window.location.hostname !== METRIKA_HOST ||
      localStorage.getItem("cookie_consent") !== "true" ||
      !window.__ymInited ||
      typeof window.ym !== "function"
    )
      return;

    const query = searchParams.toString();
    const url = pathname + (query ? `?${query}` : "");

    window.ym(YM_ID, "hit", url);
  }, [enabled, pathname, searchParams]);

  if (!enabled) return null;

  return (
    <Script id="yandex-metrika" strategy="afterInteractive">
      {`
          function __argoInitYm() {
            if (window.location.hostname !== ${JSON.stringify(METRIKA_HOST)}) return;
            if (localStorage.getItem("cookie_consent") !== "true") return;
            if (window.__ymInited) return;
            window.__ymInited = true;
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){
                (m[i].a=m[i].a||[]).push(arguments)
              };
              m[i].l=1*new Date();
              k=e.createElement(t),
              a=e.getElementsByTagName(t)[0];
              k.async=1;
              k.src=r;
              a.parentNode.insertBefore(k,a)
            })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

            ym(${YM_ID}, "init", {
              clickmap: true,
              trackLinks: true,
              accurateTrackBounce: true,
              webvisor: true
            });
          }

          if (localStorage.getItem("cookie_consent") === "true") {
            __argoInitYm();
          }
          window.addEventListener("${CONSENT_EVENT}", __argoInitYm);
        `}
    </Script>
  );
};
