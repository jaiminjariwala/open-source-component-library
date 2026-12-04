"use client";

import {useEffect, useId, useRef, useState} from "react";
import {Check, ChevronDown} from "lucide-react";

export function WorkspaceSelect<T extends string>({label, value, options, onChange, disabled = false}: {
  label: string;
  value: T;
  options: readonly {value: T; label: string}[];
  onChange: (value: T) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const selected = Math.max(0, options.findIndex(option => option.value === value));
  const show = () => {setActive(selected); setOpen(true);};
  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
    trigger.current?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  return <div ref={root} className="relative" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <button ref={trigger} id={id} type="button" role="combobox" aria-label={label}
      aria-expanded={open} aria-controls={`${id}-options`} aria-haspopup="listbox"
      aria-activedescendant={open ? `${id}-option-${active}` : undefined}
      disabled={disabled} onClick={() => open ? setOpen(false) : show()}
      onKeyDown={event => {
        if (event.key === "Escape") {event.preventDefault(); event.stopPropagation(); setOpen(false);}
        else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          if (!open) show();
          else setActive(index => (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
        } else if (event.key === "Home" && open) {event.preventDefault(); setActive(0);}
        else if (event.key === "End" && open) {event.preventDefault(); setActive(options.length - 1);}
        else if ((event.key === "Enter" || event.key === " ") && open) {event.preventDefault(); choose(active);}
        else if (event.key === "Tab") setOpen(false);
      }}
      className="flex w-full items-center justify-between gap-3 rounded-lg border border-black/10 bg-[#F5F5F5] px-3 py-2.5 text-left text-[15px] leading-[1.2] text-black outline-none transition-colors hover:bg-white focus-visible:border-black/30 focus-visible:ring-2 focus-visible:ring-black/5 disabled:cursor-not-allowed disabled:opacity-45">
      <span>{options[selected].label}</span><ChevronDown size={15} strokeWidth={1.6} className={`shrink-0 text-black/55 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
    </button>
    {open && <div id={`${id}-options`} role="listbox" aria-label={label}
      className="absolute inset-x-0 top-full z-20 mt-1.5 rounded-xl border border-black/8 bg-white p-1 shadow-[0_8px_24px_rgba(15,23,42,0.10)]">
      {options.map((option, index) => <div key={option.value} id={`${id}-option-${index}`} role="option" aria-selected={value === option.value}
        onPointerMove={() => setActive(index)} onPointerDown={event => event.preventDefault()} onClick={() => choose(index)}
        className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-2 text-[15px] leading-[1.2] text-black ${active === index ? "bg-[#F5F5F5]" : "bg-white"}`}>
        {option.label}{value === option.value && <Check size={14} strokeWidth={1.8} />}
      </div>)}
    </div>}
  </div>;
}
