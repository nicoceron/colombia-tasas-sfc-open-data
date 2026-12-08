# Tasas Financieras de Colombia — Datos Abiertos SFC (Virmont)
# Colombia Official Financial Rates — SFC Open Data (Virmont)

Dataset abierto y reproducible con tasas de captación (CDTs y cuentas de ahorro), tasas de crédito desembolsado, tasa de usura histórica y rentabilidad de fondos de pensiones y cesantías (AFP) en Colombia, construido sobre reportes oficiales de la **Superintendencia Financiera de Colombia (SFC)** publicados en `datos.gov.co`.

Open, machine-readable dataset of Colombian term deposits (CDTs), savings accounts, weekly bank lending rates, statutory usury ceilings, and pension/severance fund (AFP) returns, derived from official **Superintendencia Financiera de Colombia (SFC)** datasets on `datos.gov.co`.

- **Licencia / License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (ver [`LICENSE`](./LICENSE))
- **Última generación / Generated at:** `2026-12-08T06:21:42.150Z`
- **Cortes oficiales / Official cutoffs:** CDTs y ahorro `2026-12-01` · Crédito `2026-11-27` · Usura `2026-12-01` · AFP `2026-12-03` · TRM `2026-12-08`

---

## Comparadores interactivos en vivo / Live Interactive Explorers

- **Índice de Brecha Bancaria Colombia:** https://virmont.co/indice-brecha-bancaria/
- **Comparador de CDTs por entidad y plazo:** https://virmont.co/cdts/
- **Tasa de usura vigente hoy e historial SFC:** https://virmont.co/tasa-de-usura/
- **Fondos de Inversión Colectiva (FICs):** https://virmont.co/fics/
- **Fondos de pensiones y cesantías (AFP):** https://virmont.co/fondos-de-pensiones/

---

## Archivos incluidos / Included Files

| Archivo / File | Filas / Rows | Descripción (ES) | Description (EN) |
| --- | ---: | --- | --- |
| `datos.json` | JSON | Reporte completo del Índice de Brecha Bancaria Colombia | Full Colombia Banking Gap Index JSON payload |
| `cdts-colombia-sfc.csv` | 43 | Tasas de CDT por entidad (43 entidades vigiladas SFC), oficina vs. tesorería y plazos 30 a +360 días | CDT rates across 43 SFC-supervised entities (retail desk, treasury, and 30d to >360d terms) |
| `cdt-oficina-vs-tesoreria.csv` | 11 | Entidades con captación simultánea en oficina y tesorería + brecha en puntos básicos (`gap_bps`) | Entities reporting both retail office and treasury CDT rates + spread in bps (`gap_bps`) |
| `cuentas-ahorro-colombia.csv` | 8 | Cuentas de alto rendimiento verificadas + promedio ponderado oficial SFC (`1.25%` E.A.) | High-yield savings accounts + SFC official weighted average benchmark (`1.25%` E.A.) |
| `tasa-de-usura-historico.csv` | 18 | Historial mensual oficial de TIBC y Tasa de Usura (modalidad consumo y ordinario) | Monthly official TIBC and Usury rate history (consumer & ordinary credit) |
| `tasas-credito-bancos.csv` | 128 | Tasas efectivas anuales desembolsadas por banco (hipotecario VIS/No VIS, libre inversión, vehículo, libranza y tarjeta) | Weekly disbursement-weighted lending rates by bank (VIS/No VIS mortgage, personal, auto, payroll, cards) |
| `afp-rentabilidad-5-anos.csv` | 25 | Rentabilidad efectiva anual (1, 3, 5 y 10 años) de Protección, Porvenir, Colfondos y Skandia por multifondo | Annualized returns (1y, 3y, 5y, 10y E.A.) for Protección, Porvenir, Colfondos & Skandia across multifunds |

---

## Diccionario de datos / Data Dictionary

### 1. `cdts-colombia-sfc.csv`
- `slug`: identificador único normalizado de la entidad / normalized entity slug
- `entity`: razón social reportada por la SFC / raw entity name reported by SFC
- `entity_clean`: nombre comercial limpio / cleaned display name
- `entity_type`: tipo de establecimiento vigilado SFC / SFC institution type
- `retail_office_rate_ea`: tasa ponderada de CDT captado en oficina o red minorista (% E.A.) / retail office weighted rate (% E.A.)
- `treasury_rate_ea`: tasa ponderada de CDT captado por tesorería (% E.A.) / treasury desk weighted rate (% E.A.)
- `rate_30d_ea` .. `rate_over_360d_ea`: tasa ponderada por banda de plazo (30, 60, 90, 120, 180, 360 y >360 días, % E.A.)
- `retail_volume_cop`, `treasury_volume_cop`: montos captados en pesos colombianos (COP)
- `fogafin`: cobertura de seguro de depósitos Fogafín (`true`/`false`)
- `fecha_corte`: fecha oficial de corte (ISO `YYYY-MM-DD`)

### 2. `cdt-oficina-vs-tesoreria.csv`
- Subconjunto de entidades con tasa reportada tanto en oficina como en tesorería en el mismo corte.
- `gap_bps`: brecha en puntos básicos = `round((treasury_rate_ea - retail_office_rate_ea) * 100)`
- `cop_lost_50m_360d`: diferencia en rendimientos brutos en COP sobre un CDT de $50.000.000 a 360 días

### 3. `cuentas-ahorro-colombia.csv`
- `record_type`: `high_yield_catalog` (cuenta verificada) o `sfc_benchmark` (promedio ponderado oficial SFC de cuentas de ahorro)
- `rate_ea_base`, `rate_ea_max`: tasa base y tasa máxima efectiva anual (% E.A.)
- `sfc_weighted_avg_ea`: promedio ponderado oficial SFC de cuentas de ahorro (% E.A.)
- `gap_vs_sfc_avg_bps`: brecha en puntos básicos frente al promedio ponderado SFC
- `cuota_manejo_cop`, `min_opening_cop`, `transfers_out_cop`: costos y mínimos en COP
- `fogafin_limit_cop`, `sfc_regulated`, `exenta_4x1000_eligible`: regulación y cobertura

### 4. `tasa-de-usura-historico.csv`
- `vigencia_desde`, `vigencia_hasta`: periodo de vigencia de la resolución SFC (`YYYY-MM-DD`)
- `resolucion`: número de resolución oficial de la Superfinanciera
- `tibc_ea`: Tasa de Interés Bancario Corriente (% E.A.)
- `usura_ea`: Tasa de Usura legal (% E.A., `1.5 × TIBC`)

### 5. `tasas-credito-bancos.csv`
- `product_key`: `vivienda-vis`, `vivienda-novis`, `libre-inversion`, `vehiculo`, `libranza`, `tarjeta`
- `rate_ea`: tasa ponderada por monto desembolsado en la ventana semanal reciente (% E.A.)
- `min_rate_ea`, `max_rate_ea`: rango observado en la ventana (% E.A.)
- `disbursed_cop`, `loans`, `share_pct`: volumen desembolsado (COP), número de operaciones y participación de mercado (%)
- `rank`, `low_sample`: posición de más barato a más caro (`rank` vacío cuando `low_sample=true`, < 30 créditos)
- `delta_bps_12w`: variación en puntos básicos frente a la ventana de 12 semanas atrás

### 6. `afp-rentabilidad-5-anos.csv`
- `afp_id`, `afp_name`: administradora (`porvenir`, `proteccion`, `colfondos`, `skandia`)
- `fund_key`, `fund_name`: multifondo de pensión obligatoria o cesantías
- `return_1m_ea`, `return_6m_ea`, `return_1y_ea`, `return_3y_ea`, `return_5y_ea`, `return_10y_ea`, `return_since_start_ea`: rentabilidad efectiva anualizada (% E.A.) calculada sobre valor de unidad SFC
- `latest_unit_value`, `first_date`, `latest_date`, `fecha_corte`: valor de unidad más reciente y fechas de serie

---

## Fuentes primarias oficiales / Official Primary Sources

Todos los datos se procesan a partir de conjuntos abiertos de la Superintendencia Financiera de Colombia en `datos.gov.co`:

- Captación CDT y ahorro: `axk9-g2nh` (https://www.datos.gov.co/d/axk9-g2nh)
- Tasas de interés activas por desembolso semanal: `qzsc-9esp` (https://www.datos.gov.co/d/qzsc-9esp)
- Interés Bancario Corriente y Tasa de Usura: `pare-7x5i` (https://www.datos.gov.co/d/pare-7x5i)
- Valor de unidad de fondos de pensiones y cesantías: `uawh-cjvi` (https://www.datos.gov.co/d/uawh-cjvi)
- Fondos de Inversión Colectiva (FICs): `qhpu-8ixx` (https://www.datos.gov.co/d/qhpu-8ixx)
- TRM dólar oficial: `32sa-8pi3` (https://www.datos.gov.co/d/32sa-8pi3)

---

## Cómo citar / How to Cite

### Español
> Virmont (2026). *Tasas Financieras de Colombia — Datos Abiertos SFC e Índice de Brecha Bancaria*. Procesamiento sobre datos abiertos de la Superintendencia Financiera de Colombia (`datos.gov.co`). Licencia CC BY 4.0. Disponible en https://virmont.co/indice-brecha-bancaria/

### English
> Virmont (2026). *Colombia Official Financial Rates — SFC Open Data & Banking Gap Index*. Processed from Superintendencia Financiera de Colombia open datasets (`datos.gov.co`). Licensed under CC BY 4.0. Available at https://virmont.co/indice-brecha-bancaria/

### BibTeX
```bibtex
@dataset{virmont_colombia_tasas_sfc_2026,
  author       = {Virmont},
  title        = {Tasas Financieras de Colombia: Datos Abiertos SFC e {'I}ndice de Brecha Bancaria},
  year         = {2026},
  publisher    = {Virmont},
  url          = {https://virmont.co/indice-brecha-bancaria/},
  license      = {CC-BY-4.0}
}
```
