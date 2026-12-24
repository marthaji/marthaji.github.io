// ============================================================
//  YOUR LINKS: this is the only file you need to edit.
//  Paste each full web address between the quotes.
//  Any link left as "" is hidden on the site, so nothing leads to a 404 page.
// ============================================================
const LINKS = {
  linkedin: "https://www.linkedin.com/in/mingzhou-ji-ca-1987b724a/",
  github: "https://github.com/marthaji",
  tableau: "https://public.tableau.com/app/profile/mingzhou.ji/vizzes",
  medium: "https://medium.com/@mingzhouji036",

  notes_repo: "https://github.com/marthaji/congenial-lamp",  // "Ledgers, judgement, and the human side of audit"

  // Project links (leave empty until the project is uploaded)
  mifidpru_repo: "",     // e.g. "https://github.com/marthaji/mifidpru-disclosure-analytics"
  mifidpru_report: "",   // e.g. "https://github.com/marthaji/mifidpru-disclosure-analytics/blob/main/report/internal_audit_report.md"
  mifidpru_tableau: "",  // the link to that one Tableau dashboard
  pricing_repo: "",
  fees_repo: "",      // e.g. "https://github.com/marthaji/fees-control-audit"
  fees_report: "",    // link to report/internal_audit_report.md on GitHub
  fees_tableau: "",   // the Tableau Public dashboard
  regulatory_repo: "",
  esg_repo: "",       // e.g. "https://github.com/marthaji/esg-fund-claims-audit"
  esg_report: "",     // link to report/internal_audit_report_public.md on GitHub
  esg_tableau: "",    // the Tableau Public dashboard

  // Contact form: messages go to this address via FormSubmit (formsubmit.co).
  // After the first test message, FormSubmit emails you a random address like
  // "https://formsubmit.co/abc123..." - paste it here to hide your email from spam bots.
  contact_form: "https://formsubmit.co/mingzhouji036@gmail.com",

  // Visitor tracking with GoatCounter (free, no cookies, no cookie banner needed).
  // Sign up at goatcounter.com, pick a code (e.g. "marthaji"), then paste:
  // "https://marthaji.goatcounter.com/count". Leave "" to switch tracking off.
  goatcounter: "",
};

// ---- no need to edit below this line ----
for (const a of document.querySelectorAll("[data-link]")) {
  const url = (LINKS[a.dataset.link] || "").trim();
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  else a.hidden = true;
}
for (const el of document.querySelectorAll("[data-needs]")) {
  if (!(LINKS[el.dataset.needs] || "").trim()) el.hidden = true;
}
const nolinks = document.getElementById("nolinks");
if (nolinks) nolinks.hidden = [...document.querySelectorAll(".tiles [data-link]")].some(a => !a.hidden);

// ---- visitor tracking (only runs if goatcounter is set above) ----
if ((LINKS.goatcounter || "").trim() && !/^(localhost|127\.)/.test(location.hostname)) {
  const gc = document.createElement("script");
  gc.async = true; gc.src = "https://gc.zgo.at/count.js";
  gc.dataset.goatcounter = LINKS.goatcounter.trim();
  document.body.appendChild(gc);
}
