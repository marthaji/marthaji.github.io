// Small chart helpers shared by the project pages. Data lives in each page.
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Horizontal bars. rows: {label, value, text, cls, tip}; opts: {max, ref, refLabel}
function hbars(id, rows, opts = {}) {
  const el = document.getElementById(id); if (!el) return;
  const max = opts.max || Math.max(...rows.map(r => r.value)) * 1.08;
  const ref = opts.ref != null ? `<span class="ref" style="left:${opts.ref / max * 100}%"></span>` : "";
  el.innerHTML = `<div class="bars">${rows.map(r => `<div class="bar ${r.cls || ""}" title="${esc(r.tip || r.label + ": " + (r.text ?? r.value))}">
    <span class="lab">${esc(r.label)}</span><span class="trk"><span class="fill" style="width:${Math.max(0, r.value) / max * 100}%"></span>${ref}</span>
    <span class="val">${esc(r.text ?? r.value)}</span></div>`).join("")}</div>${opts.refLabel ? `<p class="reflab">${esc(opts.refLabel)}</p>` : ""}`;
}
// Paired bars (two measures per row). rows: {label, a, b, at, bt}; opts: {max, la, lb}
function pairbars(id, rows, opts) {
  const el = document.getElementById(id); if (!el) return;
  const max = opts.max;
  el.innerHTML = `<div class="bars">${rows.map(r => `<div class="bar pair" title="${esc(r.label)}: ${esc(opts.la)} ${esc(r.at)}, ${esc(opts.lb)} ${esc(r.bt)}">
    <span class="lab">${esc(r.label)}</span><span class="trk"><span class="k-hi" style="width:${r.a / max * 100}%"></span><span class="k-neutral" style="width:${r.b / max * 100}%"></span></span>
    <span class="val">${esc(r.at)}<br>${esc(r.bt)}</span></div>`).join("")}</div>
    <div class="legend"><span><i class="k-hi"></i>${esc(opts.la)}</span><span><i class="k-neutral"></i>${esc(opts.lb)}</span></div>`;
}
// One stacked bar with legend. parts: {label, value, cls}
function stack(id, parts) {
  const el = document.getElementById(id); if (!el) return;
  const tot = parts.reduce((s, p) => s + p.value, 0);
  el.innerHTML = `<div class="stack">${parts.map(p => `<span class="k-${p.cls}" style="flex:${p.value}" title="${esc(p.label)}: ${p.value} (${Math.round(p.value / tot * 100)}%)">${p.value / tot > .06 ? p.value : ""}</span>`).join("")}</div>
  <div class="legend">${parts.map(p => `<span><i class="k-${p.cls}"></i>${esc(p.label)}: <b>${p.value}</b></span>`).join("")}</div>`;
}
