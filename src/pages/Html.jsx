import React, { useState } from "react";

/**
 * Simple HTML -> Base64 converter page.
 * - You can paste HTML or try to fetch the HTML from a URL (may fail due to CORS).
 * - Change preview background color, text color and font before conversion.
 */
export default function Covert() {
  const [url, setUrl] = useState("");
  const [html, setHtml] = useState("");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#111111");
  const [fontFamily, setFontFamily] = useState("Arial, sans-serif");
  const [base64, setBase64] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchHtmlFromUrl() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const txt = await res.text();
      setHtml(txt);
    } catch (err) {
      setError(
        "Failed to fetch URL (likely CORS). Paste the HTML into the textarea instead."
      );
    } finally {
      setLoading(false);
    }
  }

  function safeBtoa(str) {
    try {
      return window.btoa(unescape(encodeURIComponent(str)));
    } catch {
      // fallback — best-effort
      let s = "";
      for (let i = 0; i < str.length; i++) s += String.fromCharCode(str.charCodeAt(i) & 0xff);
      return window.btoa(s);
    }
  }

  function convertToBase64() {
    setError(null);
    // inject style overrides into a copy of the HTML for conversion/preview
    let wrapped = html;
    const styleTag = `<style>body{background:${bgColor} !important; color:${textColor} !important; font-family:${fontFamily} !important;}</style>`;
    // If HTML has <head>, inject style there; otherwise prepend it.
    if (/<head[\s>]/i.test(wrapped)) {
      wrapped = wrapped.replace(/<head([\s>])/i, `<head$1${styleTag}`);
    } else {
      wrapped = styleTag + wrapped;
    }
    try {
      const b64 = safeBtoa(wrapped);
      setBase64(b64);
    } catch (err) {
      setError("Conversion failed");
    }
  }

  function copyBase64() {
    if (!base64) return;
    navigator.clipboard?.writeText(base64).catch(() => {
      setError("Copy failed");
    });
  }

  function buildPreviewSrc() {
    // create a data URL with injected styles for live preview
    const styleTag = `<style>body{background:${bgColor}; color:${textColor}; font-family:${fontFamily}; margin:8px;}</style>`;
    const content = (/<html/i.test(html) ? html : `<!doctype html><html><head>${styleTag}</head><body>${html}</body></html>`);
    return "data:text/html;charset=utf-8," + encodeURIComponent(content);
  }

  return (
    <div style={{ padding: 16, fontFamily: "Inter, system-ui, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>HTML → Base64 Converter (Covert)</h1>

      {/* <div style={{ marginBottom: 12 }}>
        <input
          style={{ width: "60%", marginRight: 8 }}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="URL to fetch HTML (optional)"
        />
        <button onClick={fetchHtmlFromUrl} disabled={loading}>Fetch URL</button>
        <span style={{ marginLeft: 12, color: "#666", fontSize: 13 }}>
          (If fetch fails due to CORS, paste HTML below)
        </span>
      </div> */}

      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>Background:</label>
        <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
        <label style={{ marginLeft: 12, marginRight: 8 }}>Text:</label>
        <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
        <label style={{ marginLeft: 12, marginRight: 8 }}>Font:</label>
        <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}>
          <option value="Arial, sans-serif">Arial</option>
          <option value="Georgia, serif">Georgia</option>
          <option value="'Courier New', monospace">Courier New</option>
          <option value="'Times New Roman', serif">Times New Roman</option>
          <option value="Verdana, sans-serif">Verdana</option>
        </select>
      </div>

      <div style={{ marginBottom: 12 }}>
        <textarea
          placeholder="Paste HTML here (or fetch from URL above)"
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          style={{ width: "100%", height: 200, padding: 8, boxSizing: "border-box" }}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <button onClick={convertToBase64} style={{ marginRight: 8 }}>Convert to Base64</button>
        <button onClick={() => { setHtml(""); setBase64(""); setError(null); }} style={{ marginRight: 8 }}>Clear</button>
        <button onClick={() => { navigator.clipboard?.writeText(html).catch(()=>setError("Copy failed")); }} >Copy HTML</button>
      </div>

      {error && <div style={{ color: "crimson", marginBottom: 12 }}>{error}</div>}

      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <h4>Base64 Output</h4>
          <textarea readOnly value={base64} style={{ width: "100%", height: 160, padding: 8 }} />
          <div style={{ marginTop: 8 }}>
            <button onClick={copyBase64} disabled={!base64} style={{ marginRight: 8 }}>Copy Base64</button>
            <button onClick={() => { if (base64) window.open("data:text/html;base64," + base64, "_blank"); }}>Open in new tab</button>
          </div>
        </div>

        <div style={{ width: 360 }}>
          <h4>Live Preview</h4>
          <iframe
            title="preview"
            src={buildPreviewSrc()}
            style={{ width: "100%", height: 320, border: "1px solid #ddd", background: "#fff" }}
          />
        </div>
      </div>
    </div>
  );
}