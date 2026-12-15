import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

export function ScreenshotDialog({ title, trigger, children, style, badge }: {
  title: string; trigger: ReactNode; children: ReactNode; style?: CSSProperties; badge?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const heading = useId();
  return <>
    <button type="button" ref={opener} aria-haspopup="dialog" aria-label={"Enlarge: " + title}
      onClick={() => dialog.current?.showModal()} style={{ cursor: "zoom-in", ...style }}>
      {trigger}
      {badge && <span aria-hidden="true" style={{ position: "absolute", right: 8, top: 8, padding: "4px 8px", borderRadius: 6, fontSize: 11, color: "#fff", background: "#172033", pointerEvents: "none" }}>↗ Enlarge</span>}
    </button>
    <dialog ref={dialog} aria-labelledby={heading}
      onClose={() => opener.current?.focus({ preventScroll: true })}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      style={{ margin: "auto", padding: 0, width: "min(calc(100% - 16px), 1320px)", maxHeight: "calc(100dvh - 16px)", overflow: "auto", border: "1px solid #475569", borderRadius: 12, background: "#111827", color: "#fff", boxShadow: "0 0 0 100vmax rgba(0,0,0,.72)" }}>
      <div>
        <div style={{ position: "sticky", top: 0, zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "10px 12px", background: "#172033" }}>
          <strong id={heading} style={{ fontSize: 13 }}>{title}</strong>
          <button autoFocus type="button" onClick={() => dialog.current?.close()}
            style={{ flexShrink: 0, minHeight: 40, padding: "4px 12px", background: "#fff", color: "#172033", borderRadius: 6 }}>Close</button>
        </div>
        {children}
      </div>
    </dialog>
  </>;
}

export function ExpandableScreenshot({ src, alt, style, loading = "lazy", decoding = "async" }: {
  src: string; alt: string; style?: CSSProperties; loading?: "lazy" | "eager"; decoding?: "async" | "sync" | "auto";
}) {
  const [fullSize, setFullSize] = useState(false);
  const { margin, marginTop, marginBottom, marginLeft, marginRight, ...imageStyle } = style || {};
  return <ScreenshotDialog title={alt} badge style={{
    position: "relative", display: "block", width: "100%", padding: 0, border: 0, background: "transparent",
    margin, marginTop, marginBottom, marginLeft, marginRight,
  }} trigger={<img src={src} alt={alt} loading={loading} decoding={decoding} style={{ ...imageStyle, width: "100%", height: "auto", display: "block" }} />}>
    <div style={{ padding: 12 }}>
      <button type="button" aria-pressed={fullSize} style={{ textDecoration: "underline", marginBottom: 10 }}
        onClick={() => setFullSize(v => !v)}>{fullSize ? "Fit to width" : "View original size"}</button>
      <div tabIndex={0} role="region" aria-label="Screenshot detail; scroll to inspect" style={{ overflow: "auto" }}>
        <img src={src} alt={alt} loading="lazy" decoding="async" style={{ display: "block", width: "auto", height: "auto", maxWidth: fullSize ? "none" : "100%", marginInline: "auto" }} />
      </div>
    </div>
  </ScreenshotDialog>;
}
