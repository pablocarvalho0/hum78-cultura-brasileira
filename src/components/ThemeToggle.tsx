import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

/** Chave compartilhada com a P2 (public/p2-curitiba), para a escolha valer no site todo. */
const CHAVE = "hum78-mode";
type Modo = "light" | "dark";

function lerModo(): Modo {
  return document.documentElement.dataset.mode === "dark" ? "dark" : "light";
}

function assinar(avisar: () => void) {
  const mo = new MutationObserver(avisar);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
  return () => mo.disconnect();
}

/**
 * Botão de tema. O site abre SEMPRE no claro (não segue o sistema); o escuro só vem daqui,
 * e a escolha fica no localStorage. O script inline do Base.astro aplica a escolha antes da
 * pintura; este componente lê o atributo data-mode do <html> e alterna.
 */
export default function ThemeToggle() {
  const modo = useSyncExternalStore<Modo>(assinar, lerModo, () => "light");

  function alternar() {
    const novo: Modo = modo === "dark" ? "light" : "dark";
    document.documentElement.dataset.mode = novo;
    try {
      localStorage.setItem(CHAVE, novo);
    } catch {
      /* navegação privada: vale só nesta visita */
    }
  }

  const escuro = modo === "dark";
  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={escuro ? "Mudar para o tema claro" : "Mudar para o tema escuro"}
      className="inline-flex min-h-11 flex-none items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-argila max-[359px]:gap-1 max-[359px]:px-2"
    >
      {escuro ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
      <span>{escuro ? "Claro" : "Escuro"}</span>
    </button>
  );
}
