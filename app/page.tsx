"use client";

import { useState, useCallback, useMemo } from "react";
import { SAMPLES } from "./samples";
import { styles, wordCountStyle } from "./page.styles";

const MAX_INPUT_WORDS = 15000;

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [stats, setStats] = useState<{ inputWords: number; outputWords: number; ms: number } | null>(null);

  const inputWords = useMemo(
    () => (input.trim() ? input.trim().split(/\s+/).length : 0),
    [input]
  );
  const overLimit = inputWords > MAX_INPUT_WORDS;
  const displayError = overLimit ? `Input exceeds ${MAX_INPUT_WORDS.toLocaleString()} words.` : error;

  const humanize = useCallback(async () => {
    const text = input.trim();
    if (!text) {
      setError("Enter or paste text to humanize.");
      return;
    }
    if (inputWords > MAX_INPUT_WORDS) {
      setError(`Input exceeds ${MAX_INPUT_WORDS.toLocaleString()} words.`);
      return;
    }
    setError("");
    setOutput("");
    setStats(null);
    setLoading(true);
    const start = Date.now();
    try {
      const res = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Request failed");
        return;
      }
      setOutput(data.text);
      setStats({ inputWords: data.inputWords, outputWords: data.outputWords, ms: Date.now() - start });
    } catch {
      setError("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  }, [input, inputWords]);

  const loadSample = useCallback((text: string) => {
    setInput(text);
    setOutput("");
    setError("");
    setStats(null);
  }, []);

  const onSampleChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const id = e.target.value;
      if (!id) return;
      const s = SAMPLES.find((x) => String(x.id) === id);
      if (s) loadSample(s.text);
      e.target.value = "";
    },
    [loadSample]
  );

  return (
    <main id="top" style={styles.main}>
      <header style={styles.header}>
        <h1 style={styles.h1}>AI Content Humanizer</h1>
        <p style={styles.sub}>
          Rewrite AI or stiff text so it sounds 100% human — energetic, direct, like a confident friend.
        </p>
      </header>

      <div style={styles.samplesRow}>
        <label style={styles.label}>Samples</label>
        <select aria-label="Load sample" style={styles.select} value="" onChange={onSampleChange}>
          <option value="">Load a sample…</option>
          {SAMPLES.map((s) => (
            <option key={s.id} value={s.id}>{s.id}. {s.title}</option>
          ))}
        </select>
      </div>

      <div style={styles.grid}>
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <span style={styles.label}>Input</span>
            {inputWords > 0 && (
              <span style={wordCountStyle(overLimit)}>
                {inputWords.toLocaleString()} / {MAX_INPUT_WORDS.toLocaleString()} words
              </span>
            )}
          </div>
          <textarea
            aria-label="Text to humanize"
            placeholder="Paste or type AI-generated text here…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={styles.textarea}
            rows={14}
            disabled={loading}
          />
        </div>
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <span style={styles.label}>Humanized</span>
            {stats && (
              <span style={styles.muted}>
                {stats.outputWords.toLocaleString()} words · {(stats.ms / 1000).toFixed(1)}s
              </span>
            )}
          </div>
          <textarea
            aria-label="Humanized output"
            readOnly
            placeholder={loading ? "Humanizing…" : "Output appears here"}
            value={output}
            style={styles.textareaReadOnly}
            rows={14}
          />
        </div>
      </div>

      {displayError && (
        <p style={styles.error} role="alert">{displayError}</p>
      )}

      <div style={styles.actions}>
        <button
          type="button"
          className="btn-primary"
          onClick={humanize}
          disabled={loading || !input.trim() || overLimit}
        >
          {loading ? "Humanizing…" : "Humanize"}
        </button>
      </div>

      <footer style={styles.footer}>
        <div style={styles.footerRow}>
          <div style={styles.footerItem}>Energetic, human-style rewrites that pass AI detectors</div>
          <div style={styles.footerDivider} aria-hidden="true" />
          <div style={styles.footerItem}>No files stored · Text stays in your session</div>
          <div style={styles.footerDivider} aria-hidden="true" />
        </div>
      </footer>
    </main>
  );
}
