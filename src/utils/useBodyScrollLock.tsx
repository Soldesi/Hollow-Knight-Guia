import { useEffect } from "react";

declare global {
  interface Window {
    __bodyLockCount?: number;
    __bodyLockPrevStyles?: {
      overflow?: string;
      position?: string;
      top?: string;
      left?: string;
      right?: string;
      width?: string;
    } | null;
    __bodyLockScrollY?: number | null;
  }
}

/**
 * Bloqueia o scroll do body quando `active` === true.
 * Suporta múltiplos modais: só restaura o body quando o contador chega a zero.
 */
export function useBodyScrollLock(active: boolean) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // inicializa contador
    window.__bodyLockCount = window.__bodyLockCount ?? 0;

    if (!active) return;

    // Ativar lock
    window.__bodyLockCount++;

    // se for o primeiro lock, guarda estilos e aplica fix
    if (window.__bodyLockCount === 1) {
      window.__bodyLockPrevStyles = {
        overflow: document.body.style.overflow || "",
        position: document.body.style.position || "",
        top: document.body.style.top || "",
        left: document.body.style.left || "",
        right: document.body.style.right || "",
        width: document.body.style.width || "",
      };
      const scrollY = window.scrollY || window.pageYOffset || 0;
      window.__bodyLockScrollY = scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
    }

    // cleanup do efeito — decrementa quando o modal fecha
    return () => {
      if (typeof window === "undefined") return;
      if (!window.__bodyLockCount) window.__bodyLockCount = 0;
      window.__bodyLockCount = Math.max(0, window.__bodyLockCount - 1);

      // se último modal foi fechado, restaura estilos e scroll
      if (window.__bodyLockCount === 0) {
        const prev = window.__bodyLockPrevStyles ?? {};
        document.body.style.overflow = prev.overflow ?? "";
        document.body.style.position = prev.position ?? "";
        document.body.style.top = prev.top ?? "";
        document.body.style.left = prev.left ?? "";
        document.body.style.right = prev.right ?? "";
        document.body.style.width = prev.width ?? "";

        const scrollY = window.__bodyLockScrollY ?? 0;
        // pequeno timeout para garantir que as mudanças tenham efeito antes de rolar
        setTimeout(() => {
          window.scrollTo(0, scrollY);
        }, 0);

        window.__bodyLockPrevStyles = null;
        window.__bodyLockScrollY = null;
      }
    };
  }, [active]);
}
