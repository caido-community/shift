const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const line = (text: string, color: string) =>
  `<div style="color:${color}">${escapeHtml(text)}</div>`;

const textStyle = {
  background: "var(--color-surface-raised)",
  border: "1px solid var(--color-line-subtle)",
  borderRadius: "8px",
  padding: "6px 10px",
  fontSize: "12px",
  lineHeight: "1.45",
  maxWidth: "240px",
  whiteSpace: "normal",
};

export function hint(title: string, detail?: string) {
  return {
    value:
      line(title, "var(--color-fg-strong)") +
      (detail === undefined ? "" : line(detail, "var(--color-fg-muted)")),
    escape: false,
    pt: {
      // Unstyled PrimeVue tooltips capture the pointer, which fires mouseleave on what's under them.
      root: { style: { pointerEvents: "none" } },
      arrow: { style: { display: "none" } },
      text: { style: textStyle },
    },
  };
}
