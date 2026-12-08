#!/usr/bin/env node
/**
 * Daily automated sync of Virmont's open Superfinanciera de Colombia dataset (CC BY 4.0).
 * Fetches https://virmont.co/indice-brecha-bancaria/datos.json and regenerates clean CSVs.
 */
import { writeFileSync } from "node:fs";

const DATA_URL = "https://virmont.co/indice-brecha-bancaria/datos.json";
const res = await fetch(DATA_URL, { headers: { "User-Agent": "virmont-open-data-sync/1.0" } });
if (!res.ok) throw new Error(`Failed to fetch ${DATA_URL}: HTTP ${res.status}`);
const data = await res.json();

function csvEscape(v) {
  if (v === null || v === undefined) return "";
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function toCsv(headers, rows) {
  return [headers.join(","), ...rows.map((r) => headers.map((h) => csvEscape(r[h])).join(","))].join("\n") + "\n";
}

writeFileSync("datos.json", JSON.stringify(data, null, 2) + "\n", "utf8");

// 1. Paired CDT office vs treasury gap CSV
const cdtPairs = (data.cdtDeskGap?.banks || []).map((b) => ({
  slug: b.slug,
  entity: b.entity,
  retail_office_ea_pct: b.retailOfficeRate,
  treasury_ea_pct: b.treasuryRate,
  gap_bps: b.gapBps,
  cop_lost_on_50m_360d: b.copLostOn50m360d,
  fogafin: b.fogafin,
  fecha_corte: data.cutoffs?.cdts || "",
}));
if (cdtPairs.length > 0) {
  writeFileSync(
    "cdt-oficina-vs-tesoreria.csv",
    toCsv(
      ["slug", "entity", "retail_office_ea_pct", "treasury_ea_pct", "gap_bps", "cop_lost_on_50m_360d", "fogafin", "fecha_corte"],
      cdtPairs,
    ),
    "utf8",
  );
}

// 2. High-yield savings accounts + SFC benchmark CSV
const accounts = (data.savingsGap?.accounts || []).map((a) => ({
  slug: a.slug,
  name: a.name,
  entity: a.entity,
  rate_ea_max_pct: a.rateEaMax,
  sfc_avg_ea_pct: data.savingsGap?.sfcWeightedAvgRateEa ?? "",
  gap_vs_sfc_bps: a.gapVsSfcBps,
  cop_extra_10m_year: a.copExtraOn10mYear,
  fogafin: a.fogafin,
  fecha_corte: data.cutoffs?.savings || "",
}));
if (accounts.length > 0) {
  writeFileSync(
    "cuentas-ahorro-colombia.csv",
    toCsv(
      ["slug", "name", "entity", "rate_ea_max_pct", "sfc_avg_ea_pct", "gap_vs_sfc_bps", "cop_extra_10m_year", "fogafin", "fecha_corte"],
      accounts,
    ),
    "utf8",
  );
}

// 3. Usura history CSV
const usuraHist = (data.usura?.history || []).map((h) => ({
  month: h.month || h.date || "",
  usura_consumo_ea_pct: h.usuraEa ?? h.usuraConsumoEa ?? "",
  tibc_consumo_ea_pct: h.tibcEa ?? h.ibcEa ?? "",
  resolucion: h.resolucion || "",
}));
if (usuraHist.length > 0) {
  writeFileSync("tasa-de-usura-historico.csv", toCsv(["month", "usura_consumo_ea_pct", "tibc_consumo_ea_pct", "resolucion"], usuraHist), "utf8");
}

console.log(
  `[sync] Updated datos.json (fechaCorte=${data.fechaCorte}, cdtPairs=${cdtPairs.length}, accounts=${accounts.length}, usura=${usuraHist.length})`,
);
