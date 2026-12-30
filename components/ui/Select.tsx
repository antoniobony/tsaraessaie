"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

type SelectProps = {
  id: string;
  name: string;
  /** id du <label> associé (pour les lecteurs d'écran). */
  labelId: string;
  value: string;
  options: readonly string[];
  /** Libellé affiché pour chaque valeur (traductions) ; à défaut, la valeur elle-même. */
  labels?: Record<string, string>;
  placeholder: string;
  onChange: (value: string) => void;
  /** Champ facultatif : ajoute en tête une option pour effacer le choix. */
  clearLabel?: string;
  invalid?: boolean;
  describedBy?: string;
  disabled?: boolean;
};

/**
 * Liste déroulante personnalisée (motif WAI-ARIA « combobox » en lecture seule + « listbox »).
 * Clavier : Entrée / Espace / flèches pour ouvrir, flèches, Début / Fin pour naviguer,
 * saisie de lettres pour aller à une option, Entrée pour choisir, Échap pour fermer.
 */
export function Select({
  id,
  name,
  labelId,
  value,
  options,
  labels,
  placeholder,
  onChange,
  clearLabel,
  invalid,
  describedBy,
  disabled,
}: SelectProps) {
  const listId = useId();
  const listed = options.map((o) => ({ value: o, label: labels?.[o] ?? o }));
  const items = clearLabel ? [{ value: "", label: clearLabel }, ...listed] : listed;
  // Rien de choisi (valeur vide) : on affiche l'invite, sans coche dans la liste.
  const selectedIndex = value === "" ? -1 : items.findIndex((i) => i.value === value);

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [dropUp, setDropUp] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: "", timer: 0 });

  const optionId = (i: number) => `${listId}-opt-${i}`;

  function openList(index?: number) {
    if (disabled) return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom;
      setDropUp(below < 340 && rect.top > below);
    }
    setActive(index ?? (selectedIndex >= 0 ? selectedIndex : 0));
    setOpen(true);
  }

  function close(focusButton = true) {
    setOpen(false);
    if (focusButton) buttonRef.current?.focus();
  }

  function choose(i: number) {
    onChange(items[i].value);
    close();
  }

  // Fermeture au clic à l'extérieur.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // L'option active reste visible quand on navigue au clavier.
  useEffect(() => {
    if (!open) return;
    document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, open]);

  function onTypeahead(key: string) {
    const t = typeahead.current;
    window.clearTimeout(t.timer);
    t.text += key.toLowerCase();
    t.timer = window.setTimeout(() => (t.text = ""), 600);
    const start = open ? active + 1 : 0;
    const order = [...items.slice(start), ...items.slice(0, start)];
    const hit = order.find((i) => i.label.toLowerCase().startsWith(t.text));
    if (hit) {
      const index = items.indexOf(hit);
      if (open) setActive(index);
      else openList(index);
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList(e.key === "ArrowUp" ? items.length - 1 : undefined);
      } else if (e.key.length === 1 && /\S/.test(e.key)) {
        onTypeahead(e.key);
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((a) => Math.min(a + 1, items.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(items.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) onTypeahead(e.key);
    }
  }

  const shownLabel = selectedIndex >= 0 ? items[selectedIndex].label : placeholder;
  const isPlaceholder = value === "";

  return (
    <div ref={rootRef} className="relative mt-2">
      <button
        ref={buttonRef}
        id={id}
        name={name}
        type="button"
        role="combobox"
        disabled={disabled}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={cn(
          "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border bg-white py-3 pl-4 pr-2 text-left text-base transition-colors duration-200 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60",
          invalid
            ? "border-red-600 focus:border-red-600 focus:ring-red-600/15"
            : open
              ? "border-sea-600 ring-4 ring-turquoise-500/20"
              : "border-petrol-700/15 hover:border-sea-600/50 hover:bg-turquoise-50/40 focus:border-sea-600 focus:ring-turquoise-500/20",
        )}
      >
        <span className={cn("truncate", isPlaceholder ? "text-muted" : "font-semibold text-petrol-700")}>
          {shownLabel}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
            invalid ? "text-red-600" : open ? "bg-turquoise-50 text-petrol-700" : "text-sea-600 group-hover:bg-turquoise-50 group-hover:text-petrol-700",
          )}
        >
          <ChevronDown className={cn("h-5 w-5 transition-transform duration-200", open && "rotate-180")} strokeWidth={2.25} />
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-labelledby={labelId}
            tabIndex={-1}
            initial={{ opacity: 0, y: dropUp ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: dropUp ? 6 : -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute inset-x-0 z-30 max-h-80 overflow-y-auto rounded-2xl border border-petrol-700/10 bg-white p-1.5 shadow-[0_24px_48px_-20px_rgba(6,43,58,0.35)]",
              dropUp ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top",
            )}
          >
            {items.map((item, i) => {
              const selected = i === selectedIndex;
              const isActive = i === active;
              return (
                <li
                  key={item.value || "__clear"}
                  id={optionId(i)}
                  role="option"
                  aria-selected={selected}
                  onPointerMove={() => setActive(i)}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => choose(i)}
                  className={cn(
                    "flex cursor-pointer select-none items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[0.95rem] transition-colors duration-100",
                    isActive ? "bg-turquoise-50 text-petrol-700" : "text-ink",
                    selected && "font-bold text-petrol-700",
                    item.value === "" && !selected && "text-muted",
                  )}
                >
                  <span>{item.label}</span>
                  {selected ? <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-sea-600" strokeWidth={2.75} /> : null}
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
