"use client";

import {useEffect, useId, useRef} from "react";

export function PermanentDeleteDialog({busy, error, onCancel, onConfirm}: {
  busy: boolean;
  error?: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const messageId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    cancel.current?.focus();
    return () => {if (previous?.isConnected) previous.focus();};
  }, []);
  const buttonClass = "rounded-lg border border-black/8 bg-[#F5F5F5] px-2 py-[5px] text-[15px] leading-[1.1] text-black transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-45";
  return <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/12 p-6"
    onClick={() => {if (!busy) onCancel();}}>
    <div ref={panel} role="alertdialog" aria-modal="true" aria-label="Confirm permanent deletion" aria-describedby={messageId}
      tabIndex={-1} className="w-max max-w-full rounded-[18px] border border-black/8 bg-white px-5 py-4 shadow-[0_20px_60px_rgba(15,23,42,0.12)]"
      onClick={event => event.stopPropagation()}
      onKeyDown={event => {
        if (event.key === "Escape") {event.preventDefault(); event.stopPropagation(); if (!busy) onCancel();}
        if (event.key === "Tab") {
          const buttons = [...(panel.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? [])];
          if (!buttons.length) {event.preventDefault(); return;}
          const first = buttons[0], last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) {event.preventDefault(); last.focus();}
          else if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first.focus();}
        }
      }}>
      <p id={messageId} className="text-[14px] leading-[1.5] text-black sm:whitespace-nowrap">Are you sure you want to delete this permanently?</p>
      {error && <p role="alert" className="mt-2 max-w-sm text-[13px] leading-[1.4] text-red-700">{error}</p>}
      <div className="mt-4 flex justify-end gap-2">
        <button ref={cancel} type="button" className={buttonClass} disabled={busy} onClick={onCancel}>Cancel</button>
        <button type="button" className={buttonClass} disabled={busy} onClick={onConfirm}>{busy ? "Deleting…" : "Delete"}</button>
      </div>
    </div>
  </div>;
}
