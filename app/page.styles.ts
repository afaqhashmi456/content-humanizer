import type { CSSProperties } from "react";

export const styles = {
  main: {
    maxWidth: 1000,
    margin: "0 auto",
    padding: "clamp(1rem, 4vw, 2.5rem)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  } satisfies CSSProperties,

  header: {
    textAlign: "center",
    marginBottom: "0.5rem",
  } satisfies CSSProperties,

  h1: {
    fontFamily: "var(--font-serif)",
    fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
    fontWeight: 600,
    margin: 0,
    color: "var(--text)",
  } satisfies CSSProperties,

  sub: {
    margin: "0.5rem 0 0",
    color: "var(--muted)",
    fontSize: "0.95rem",
  } satisfies CSSProperties,

  samplesRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    flexWrap: "wrap",
  } satisfies CSSProperties,

  label: {
    fontSize: "0.8125rem",
    fontWeight: 500,
    color: "var(--muted)",
  } satisfies CSSProperties,

  select: {
    padding: "0.5rem 0.75rem",
    borderRadius: "var(--radius)",
    border: "1px solid var(--border)",
    background: "var(--surface)",
    color: "var(--text)",
    fontSize: "0.9rem",
    minWidth: 220,
  } satisfies CSSProperties,

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "1.25rem",
  } satisfies CSSProperties,

  panel: {
    background: "var(--surface)",
    borderRadius: "var(--radius)",
    boxShadow: "var(--shadow)",
    overflow: "hidden",
  } satisfies CSSProperties,

  panelHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.75rem 1rem",
    borderBottom: "1px solid var(--border)",
  } satisfies CSSProperties,

  muted: {
    fontSize: "0.8125rem",
    color: "var(--muted)",
  } satisfies CSSProperties,

  textarea: {
    width: "100%",
    minHeight: 320,
    padding: "1rem",
    border: "none",
    fontSize: "0.9375rem",
    lineHeight: 1.65,
    color: "var(--text)",
    outline: "none",
  } satisfies CSSProperties,

  textareaReadOnly: {
    width: "100%",
    minHeight: 320,
    padding: "1rem",
    border: "none",
    fontSize: "0.9375rem",
    lineHeight: 1.65,
    color: "var(--text)",
    outline: "none",
    background: "var(--bg)",
  } satisfies CSSProperties,

  error: {
    margin: 0,
    padding: "0.75rem 1rem",
    background: "#fef2f2",
    color: "#991b1b",
    borderRadius: "var(--radius)",
    fontSize: "0.9rem",
  } satisfies CSSProperties,

  actions: {
    display: "flex",
    justifyContent: "center",
  } satisfies CSSProperties,

  footer: {
    marginTop: "auto",
    paddingTop: "1.5rem",
    fontSize: "0.8rem",
    color: "var(--muted)",
    textAlign: "center",
  } satisfies CSSProperties,

  footerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.75rem",
    flexWrap: "wrap",
  } satisfies CSSProperties,

  footerItem: {
    padding: "0.3rem 0.6rem",
    borderRadius: 999,
    background: "var(--surface)",
    border: "1px solid var(--border)",
  } satisfies CSSProperties,

  footerDivider: {
    width: 4,
    height: 4,
    borderRadius: "50%",
    background: "var(--border)",
  } satisfies CSSProperties,
} as const;

export const wordCountStyle = (overLimit: boolean): CSSProperties => ({
  ...styles.muted,
  color: overLimit ? "#b91c1c" : "var(--muted)",
});
