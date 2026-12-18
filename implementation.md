# Portfolio Implementation Specification

## 0. Non-negotiable instructions for the coding agent

Build the complete portfolio described in this file. Treat this document as the implementation specification, not as a brief for further design exploration. Do not ask the user to make layout, content, technology, routing, or component decisions that are already settled here.

### Source-of-truth order

1. **`design.md` is the single source of truth for visual design.** Read it completely before implementing any UI. Follow its layout, visual language, typography, spacing, colours, component styling, responsive behaviour, and interaction direction. Do not create a competing design system or override its design decisions.
2. **`SDP_Team_16_Report_Final.pdf` is the single source of truth for project facts and portfolio content.** Use only the information, figures, tables, names, values, and claims contained in that report. This implementation file transcribes and organises those facts; it does not author new project facts.
3. **This file is the source of truth for implementation decisions and information architecture.** It decides the framework, routes, page content, component structure, asset mapping, chart data, navigation, and acceptance criteria.

If `design.md` gives a visual instruction that differs from a visual suggestion in this file, follow `design.md`. If any proposed text, claim, image, metric, or person is not supported by the report, do not add it. If a required report figure cannot be accessed, do not replace it with stock imagery, an AI-generated technical image, or an invented diagram. Stop using that asset and report the missing source asset clearly.

### Absolute content rules

- Do not invent a team name. The title page names the three students but does not print a team name or team number. Use **“Project Team”** as the section label. Do not promote `Team_16` from the PDF filename into a claim printed on the report title page.
- Do not invent individual roles, biographies, responsibilities, achievements, social profiles, email addresses, phone numbers, testimonials, awards, dates, or project outcomes.
- Do not display the students' SRNs on the public website. The report contains them, but they are student identifiers and are not needed for the portfolio. Display the three names only.
- Do not claim that the design was experimentally validated, manufactured, installed in an Intel system, or tested under a real 253 W processor load. The report describes numerical CFD work and explicitly says experimental validation remains future work.
- Do not describe 0.4 LPM as an optimum. It is the **selected operating compromise**, not a proven optimum.
- Do not claim that either nanofluid outperforms the EG+DW base coolant. The report explicitly says there is no like-for-like EG+DW baseline for Stage 3 and makes no improvement claim.
- Do not rank GO against GA. The report says their reported differences are negligible and neither variant is ranked above the other.
- Do not compare Stage 3 nanofluid numbers directly with Stage 2 EG+DW numbers as though they were like-for-like runs. The report records a geometry / flow-split mismatch between the stages and explicitly says Stage 3 is not compared with Stage 2.
- Do not rank the Dual-Path (DP) layout against UP and SP. It is shown as a reference result only.
- Do not report a hydraulic diameter, Reynolds number, or heat-transfer coefficient. The channel depth is not annotated in the drawings, so the report does not report these quantities.
- Do not imply a data-centre simulation was performed. The report discusses scale-up implications only; it says no data-centre simulation was performed.
- Do not add content from websites, general engineering knowledge, other project files, or memory. Project content must remain report-grounded.
- Do not use lorem ipsum or empty placeholder content. Every visible section must use the content specified below.

---

## 1. Product definition

Create a polished, responsive, multi-page academic engineering project portfolio for the Senior Design Project titled:

**Nanofluid-Cooled Microchannel Heat Sink for Intel Core i9-14900K Thermal Management**

The portfolio presents the problem, research objectives, CFD methodology, three serpentine layouts, numerical results, the flow-rate trade-off, the GO/GA nanofluid comparison, limitations, future work, team, institution, and references.

This is a **project portfolio / technical case study**, not an e-commerce site, personal résumé, SaaS product, or live engineering simulator. The site must communicate the actual scope and findings of the report accurately and make the figures and numerical results easy to understand.

### Primary visitor journey

1. Understand the cooling problem and what the project studies.
2. See why three serpentine channel layouts were screened.
3. Understand the CFD workflow and simulation boundary conditions.
4. Explore the eight-point flow-rate study and why 0.4 LPM was selected as a compromise.
5. See the GO and GA nanofluid results without overstating them.
6. Understand the contradictions and limitations before interpreting the results.
7. Identify the student team, guides, department, university, and cited literature.

---

## 2. Technology and deployment — fixed decisions

Use this stack. Do not substitute a different framework.

- **Framework:** Next.js using the App Router.
- **Language:** TypeScript.
- **UI:** React.
- **Styling:** Tailwind CSS, configured to match `design.md`.
- **Charts:** Recharts for the numerical charts on the Results page.
- **Icons:** `lucide-react` only for small interface icons where `design.md` calls for them. Do not use icons as replacements for technical figures.
- **Package manager:** npm.
- **Hosting:** Vercel.
- **Content/data:** local, typed TypeScript data. No CMS or database.
- **Assets:** local static assets in `public/`; no remote image service.

Use the current stable versions compatible with one another when creating the app. Do not pin obsolete versions from this specification.

### Runtime and architecture decisions

- Implement the seven routes in Section 3 using the Next.js App Router.
- Keep report content in typed data modules, not duplicated across page components.
- Use Server Components by default. Use Client Components only for Recharts, mobile navigation interaction, and any other interaction that genuinely requires client-side state.
- The site is content-only. Do not add authentication, user accounts, a database, API routes, server actions, a contact form, analytics, or environment variables.
- Pre-render all portfolio pages as static content wherever the framework permits. The data is fixed and does not need runtime fetching.
- Use local image assets. Do not depend on external image hosts at runtime.
- Use semantic HTML, keyboard-operable navigation, meaningful image alt text, visible focus states, and accessible chart labels / summaries.
- Ensure the project builds successfully with `npm run build` and runs locally with `npm run dev`.

### Vercel delivery

Configure the repository as a standard Next.js application so Vercel detects the framework automatically. Do not add custom server configuration or a database dependency. Before declaring the implementation complete:

1. Run the production build locally and fix all errors and warnings that are caused by the implementation.
2. Confirm all seven routes render directly when opened by URL, not only when navigated to from the homepage.
3. Confirm local images load and charts render on the production build.
4. Confirm no secrets or environment variables are required.
5. Leave the repository ready to import into Vercel with the default Next.js build settings.

Official deployment reference for the implementation workflow: [Next.js — Deploy to Vercel](https://nextjs.org/learn/pages-router/deploying-nextjs-app-deploy). Vercel automatically detects a Next.js project and supplies the standard build settings; keep the project conventional so that detection works.

---

## 3. Routes and global navigation

Create exactly these seven public routes:

| Route | Navigation label | Page purpose |
|---|---|---|
| `/` | Overview | Introduce the project and show its key findings and scope note. |
| `/project` | Project | Explain the cooling problem, motivation, research gaps, applications, and objectives. |
| `/methodology` | Methodology | Show the workflow, geometry, mesh, CFD setup, coolant properties, and governing quantities. |
| `/results` | Results | Present Stage 1 layout screening, Stage 2 flow-rate data, the selected operating point, and Stage 3 GO/GA comparison. |
| `/discussion` | Discussion | Explain the trends, operating regions, contradictions, limitations, and future work. |
| `/team` | Team | Present the student names, guides, department, and university. |
| `/references` | References | Present the complete bibliography from the report. |

### Global header

- Show the project identity using the exact report title or a shortened title that remains faithful to it: **Nanofluid-Cooled Microchannel Heat Sink**.
- Include links to all seven routes.
- Provide a clear active-route state.
- Make the navigation responsive. On small screens, use a keyboard-accessible menu button and menu panel.
- Do not add a separate “Contact”, “Hire us”, “Book a call”, or social-links navigation item. The report provides no contact details or social profiles.

### Global footer

Display these report-derived institutional details:

- Senior Design Project (20EMEW401)
- Academic year 2026–27
- Department of Mechanical Engineering
- KLE Technological University, Vidyanagar, Hubballi 580031

Include links to the same seven routes. Do not invent a copyright owner, slogan, email address, or social account.

---

## 4. Page-by-page content and layout specification

## 4.1 Overview — `/`

### Section 1: Project hero

Display the following exact hierarchy:

- Eyebrow: **Senior Design Project (20EMEW401)**
- H1: **Nanofluid-Cooled Microchannel Heat Sink for Intel Core i9-14900K Thermal Management**
- Supporting copy: explain that the report numerically studies a serpentine microchannel heat sink using ANSYS Fluent and evaluates coolant outlet temperature, heat transfer through the channel walls, static pressure drop, and the resulting hydraulic pumping power.
- Primary CTA: **Explore the Results** → `/results`
- Secondary CTA: **View Methodology** → `/methodology`

### Hero image

Use the Staggered-Path (SP) isometric CAD rendering from **Figure 4.3**, PDF page 19. This is the most representative geometry image. Crop the figure itself, not the entire PDF page. Keep the original geometry proportions and do not redraw it into a different channel arrangement.

If the crop contains enough white page margin to look poor, crop more tightly around the original geometry while retaining the full model. Do not add a made-up CPU, motherboard, water-cooling loop, pump, or server photograph.

### Section 2: Key project facts

Show four concise metric cards. Use exactly these values and labels:

1. **0.4 LPM** — Selected operating flow; add the equivalent mass flow rate **0.00725 kg/s**.
2. **1,401.5 W** — Stage 2 wall heat transfer rate at the selected flow.
3. **58.9 kPa** — Stage 2 static pressure drop at the selected flow.
4. **0.392 W** — Stage 2 hydraulic pumping power at the selected flow.

Label this group **Selected Stage 2 operating point**. Add a nearby note: **The selected flow is a compromise, not a claimed optimum.**

### Section 3: Three stages of the study

Display three ordered cards or steps:

- **Stage 1 — Layout screening:** UP, DP, and SP were assessed using EG+DW at a nominal flow of 0.25 LPM. SP was selected for further study; DP remains a reference result and is not ranked.
- **Stage 2 — Flow-rate study:** the SP layout with EG+DW was studied at eight flow rates from 0.2 to 0.9 LPM. The study weighs rising wall heat rate against rising pressure drop and hydraulic power.
- **Stage 3 — Nanofluid variants:** EG+DW+GO and EG+DW+GA were studied at a nominal 0.4 LPM with 0.01 vol% secondary phase. Their reported results are practically identical; the report does not claim improvement over EG+DW.

### Section 4: Core finding

Use a compact comparison based on Stage 1:

| Layout | Outlet temperature | Wall heat rate | Static pressure drop |
|---|---:|---:|---:|
| Uni-Path (UP) | 339.99 K | 614.2 W | 54.3 kPa |
| Staggered-Path (SP) | 351.43 K | 956.1 W | 28.9 kPa |

Caption: **Stage 1 comparison using EG+DW at nominal 0.25 LPM.**

Explain that SP had a 46.8% lower pressure drop than UP and transferred 55.7% more heat through the walls under this comparison. Do not say that it had the lowest outlet temperature; its outlet temperature was higher because it carried more heat with the same coolant.

DP may appear in a “reference result” note with its report values (339.67 K, 1,218.8 W, 54.1 kPa), but do not add it to a ranked comparison or imply the experiment has established it as better or worse.

### Section 5: Prominent scope / interpretation note

This note must be visible on the homepage without requiring the visitor to open the Discussion page:

**Important scope note:** The model uses a fluid-only domain with channel walls held at a fixed temperature of 373 K. The reported wall heat rates are not the 253 W processor load, and the model does not predict the actual Intel Core i9-14900K temperature. All results are numerical; experimental validation remains future work.

### Section 6: Next-page links

Provide direct links to Project, Methodology, Results, Discussion, Team, and References. Keep the wording report-specific; do not invent promotional copy.

---

## 4.2 Project — `/project`

### Section 1: Problem statement

Heading: **Heat removal from a high-power processor**.

Explain, using only the report's introduction, that processor electrical power is released as heat, the heat is produced over a small area, and insufficient heat removal raises silicon temperature and can cause the processor to reduce clock speed to protect itself.

Show the processor specifications listed in the report as context:

- Intel Core i9-14900K base power: **125 W**
- Maximum turbo power: **253 W**
- Maximum junction temperature: **100 °C**

Make clear that these are the processor specifications quoted in the report, not test conditions imposed as a 253 W heat load in the CFD model.

### Section 2: Why a microchannel heat sink

Explain the basic report concept: coolant flows through small channels, gains heat from the channel walls, rises in temperature along the channel, and carries heat away. The engineering balance is between heat transferred and the pressure / pumping effort needed to move the coolant.

Show the report's energy relation as a readable equation:

`Q = ṁ cp ΔT`

Explain the variables in a short definition list:

- `ṁ`: total coolant mass flow rate
- `cp`: specific heat
- `ΔT`: coolant temperature rise
- `Qw`: total heat transfer rate through the channel walls
- `ΔP`: static pressure drop
- `Phyd = ΔP · V̇`: hydraulic pumping power

### Section 3: Research gaps

Show these three gaps from Chapter 2:

1. Many studies report heat-transfer gains from a layout or nanofluid but give pressure drop and pumping power less attention.
2. The effect of flow rate on heat rate, pressure drop, and pumping power for one serpentine layout is often reported for only a few flow rates.
3. Published reports disagree on whether the heat-transfer benefit of nanofluids is worth the pumping cost, so temperature, heat, and pressure should be shown together.

### Section 4: Project objectives

Display the four objectives in their report order:

1. Compare UP, DP, and SP in terms of outlet temperature, wall heat rate, and pressure drop.
2. Study the selected layout at eight mass flow rates and show how temperature, wall heat rate, pressure drop, and hydraulic power change with flow rate.
3. Select an operating flow rate by weighing added heat against added pumping power.
4. Compare GO and GA nanofluid variants at the selected flow rate, and state the contradictions and limitations of the data.

### Section 5: Applications identified in the report

Use four text cards; do not add new applications:

- Desktop and workstation computers — liquid cooling of high-power processors.
- Data centres — direct liquid cooling of servers. Add the note that no data-centre simulation was performed in this project.
- Power electronics — cooling of inverters and converters.
- Lasers and high-power LEDs — removal of concentrated heat from small devices.

### Section 6: Design requirements

List the six design requirements from Chapter 1:

1. Layout footprint must fit the heated area of the processor package.
2. Coolant inlet temperature: 300 K.
3. Heated wall temperature: 373 K, giving a 73 K wall-to-inlet temperature difference.
4. Keep static pressure drop and hydraulic power as low as possible for a given heat rate.
5. Distribute coolant over the whole heated area using serpentine layouts.
6. Use a 60:40 ethylene glycol / deionised water base coolant and allow nanofluid variants without changing geometry.

Do not add specifications that do not appear in the report.

---

## 4.3 Methodology — `/methodology`

### Section 1: Work plan

Use **Figure 3.1 — Work plan of the study**, PDF page 14, as the primary methodology image. Crop the diagram, preserving the sequence. Also render the same steps as accessible HTML text so the workflow is understandable if the image is not loaded.

Workflow order:

1. Problem definition and literature review.
2. CAD modelling and meshing of UP, DP, and SP.
3. Stage 1: layout screening using EG+DW.
4. Stage 2: flow-rate study of the Staggered-Path layout using EG+DW.
5. Selection of the operating flow rate by trade-off.
6. Stage 3: EG+DW+GO and EG+DW+GA at the selected nominal flow rate.
7. Discussion, contradictions, and limitations.

### Section 2: Geometry comparison

Present three distinct geometry cards using the source figures below. Keep the names and abbreviations consistent across all pages.

**Uni-Path (UP)**
- One continuous channel.
- Turns back on itself six times.
- One inlet and one outlet.
- Annotated span: 45 mm × 19 mm.
- Source: Figure 4.1, PDF page 18.

**Dual-Path (DP)**
- Two parallel serpentine paths side by side.
- Each path has its own inlet.
- Annotated span: 45 mm × 39 mm.
- The coolant is shared between the two paths.
- Source: Figure 4.2, PDF page 18.

**Staggered-Path (SP)**
- Channels are staggered over two levels.
- Two inlets and two outlets.
- Annotated overall length: 42.30 mm.
- Selected after Stage 1 for the flow-rate study.
- Source: Figure 4.3, PDF page 19.

State that all three layouts use a channel width of **1.50 mm**.

### Section 3: Mesh information

Use **Figure 4.4 — Meshes: UP, DP, SP, and SP inlet / outlet faces**, PDF page 19. Crop the montage and retain all four subfigures and original inlet / outlet colour cues.

Show this table exactly:

| Layout | Annotated span | Nodes | Elements |
|---|---:|---:|---:|
| UP | 45 × 19 mm | 49,128 | 236,937 |
| DP | 45 × 39 mm | 97,752 | 471,509 |
| SP | 42.30 mm length | 123,768 | 581,756 |

Mesh facts:

- Tetrahedral elements.
- Nominal element size: 0.5 mm.
- SP has the largest mesh because it has two levels of channels.
- The channel depth is not annotated in the drawings. Therefore, the report does not state hydraulic diameter, Reynolds number, or heat-transfer coefficient. Display this as an explicit note beneath the table.

### Section 4: CFD model and boundary conditions

Use a structured table:

| Item | Report setting |
|---|---|
| CAD software | SolidWorks |
| Meshing software | ANSYS Meshing |
| CFD software | ANSYS Fluent |
| Solver | Pressure-based, steady; energy equation on |
| Turbulence model | k-ω SST (Menter, 1994) |
| Mesh | Tetrahedral; nominal element size 0.5 mm |
| Inlet | Mass-flow inlet at 300 K; equal flow through each inlet |
| Outlet | Pressure outlet at 0 Pa gauge |
| Channel wall | No-slip; fixed temperature 373 K |
| Domain | Fluid-only |
| Outlet temperature | Area-weighted average |

Clearly explain that the wall temperature is imposed because the domain contains the fluid only; wall heat transfer rate is a result of the CFD calculation.

### Section 5: Coolant properties

Use the report's values as entered in Fluent. Keep the table units visible.

| Property | EG+DW | EG+DW+GO | EG+DW+GA |
|---|---:|---:|---:|
| Density, ρ (kg/m³) | 1088 | 1097 | 1097.24 |
| Specific heat, cp (J/kg·K) | 3410 | 3340 | 3350 |
| Thermal conductivity, k (W/m·K) | 0.400 | 0.583 | 0.689 |
| Dynamic viscosity, μ (Pa·s) | 0.0026 | 0.0028 | 0.0023 |

Add this exact qualification: **Values as entered in the Fluent set-up.** Do not independently correct, normalise, or replace the property values.

Define EG+DW as the 60:40 ethylene glycol and deionised water base mixture. Define GO and GA only as the two variants named in the report: EG+DW+GO and EG+DW+GA. Do not expand GO or GA into chemical names that the report does not provide.

### Section 6: Stage 3 multiphase setup

Place this in a clearly labelled subsection so visitors do not mistake it for the Stage 1 / Stage 2 base-fluid setup:

- Eulerian multiphase model.
- EG+DW as the primary phase.
- Nanoparticle phase as the secondary phase.
- Secondary phase volume fraction: 0.01 vol%.
- Phase Coupled SIMPLE scheme.
- Schiller and Naumann model for interphase drag.
- Ranz and Marshall model for interphase heat exchange.
- 1000 iterations.

### Section 7: Quantities and equations

Define the reported outputs:

- Outlet temperature `Tout`: area-weighted average at the outlet.
- Coolant temperature rise `ΔT = Tout − Tin`; the inlet temperature is 300 K.
- Wall heat transfer rate `Qw`: total heat flowing from the walls into the coolant.
- Static pressure drop `ΔP = Pin − Pout`.
- Hydraulic head `h = ΔP / (ρg)`.
- Volumetric flow rate `V̇ = ṁ / ρ`.
- Hydraulic pumping power `Phyd = ΔP · V̇`.

Explain that hydraulic power is the power delivered to the fluid; an actual pump would require more power because of pump efficiency. The report uses hydraulic power only to compare cases.

---

## 4.4 Results — `/results`

This is the most data-rich page. Make the three stages visually distinct and keep each stage's operating conditions visible. Every chart and table must show units. Use a responsive layout; never place all data in tiny unreadable text.

### Section 1: Stage 1 — layout screening

Heading: **Three layouts at nominal 0.25 LPM**.

State that all three layouts were run with EG+DW at nominal 0.25 LPM. Display:

| Layout | Outlet T (K) | Static pressure drop (Pa) | Wall heat rate Qw (W) | Hydraulic power (W) |
|---|---:|---:|---:|---:|
| UP | 339.99 | 54,287 | 614.2 | 0.226 |
| DP (reference only) | 339.67 | 54,079 | 1,218.8 | Not reported |
| SP | 351.43 | 28,895 | 956.1 | 0.120 |

Use three source contour images, each separately cropped:

- Figure 5.1 — static temperature of UP, PDF page 20.
- Figure 5.2 — static temperature of DP, PDF page 21.
- Figure 5.3 — static temperature of SP, PDF page 22.

The explanation must say:

- SP had a 46.8% lower pressure drop than UP.
- SP took 55.7% more heat from the walls than UP.
- SP was selected for the flow-rate study.
- DP is included for reference only and is not ranked.
- SP's higher outlet temperature than UP reflects the higher heat carried by the coolant at the same nominal flow; do not describe a higher outlet temperature as a lower temperature or as automatically better cooling.

### Section 2: Stage 2 — flow-rate study

Heading: **How flow rate changes thermal and hydraulic performance**.

State the conditions: SP layout, EG+DW, inlet temperature 300 K, wall temperature 373 K. The eight total mass-flow settings correspond to 0.2–0.9 LPM.

Use this complete data set. It is the canonical chart / table source for Stage 2:

| Flow (LPM) | Total mass flow (kg/s) | Tout (K) | ΔT (K) | Qw (W) | ΔP (Pa) | Head (m) | Phyd (W) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.2 | 0.003627 | 353.22 | 53.22 | 789.6 | 21,567 | 2.02 | 0.072 |
| 0.3 | 0.005440 | 348.31* | 48.31 | 1,105.7 | 38,848 | 3.64 | 0.194 |
| 0.4 | 0.007253 | 345.47 | 45.47 | 1,401.5 | 58,861 | 5.51 | 0.392 |
| 0.5 | 0.009067 | 343.66 | 43.66 | 1,682.8 | 81,292 | 7.62 | 0.677 |
| 0.6 | 0.010880 | 342.64 | 42.64 | 1,953.2 | 106,047 | 9.94 | 1.060 |
| 0.7 | 0.012693 | 341.85 | 41.85 | 2,215.2 | 133,103 | 12.47 | 1.553 |
| 0.8 | 0.014507 | 341.08 | 41.08 | 2,470.0 | 162,430 | 15.22 | 2.166 |
| 0.9 | 0.016320 | 340.75 | 40.75 | 2,719.2 | 193,952 | 18.17 | 2.909 |

`*` The 0.3 LPM outlet temperature is marked approximate in the report. Keep the asterisk and explain it in the table footnote and chart tooltip. Do not present it as an exact measurement.

Build these responsive charts with Recharts using the exact data above:

1. **Outlet temperature vs flow rate** — x-axis: flow rate (LPM); y-axis: outlet temperature (K). The curve decreases and flattens above 0.7 LPM.
2. **Wall heat transfer rate vs flow rate** — x-axis: flow rate (LPM); y-axis: wall heat rate (W). The curve rises from 789.6 W to 2,719.2 W.
3. **Static pressure drop vs flow rate** — x-axis: flow rate (LPM); y-axis: static pressure drop (kPa). Convert the displayed values from Pa to kPa only for chart readability; retain the underlying reported Pa values in the source data and the table.
4. **Hydraulic power vs flow rate** — x-axis: flow rate (LPM); y-axis: hydraulic power (W). The curve rises from 0.072 W to 2.909 W.

Highlight the 0.4 LPM point visually in all four charts and identify it in the legend or chart annotation as **Selected operating compromise**. Do not call it an optimum.

Use **Figure 5.4 — Stage 2 results against total mass flow rate**, PDF page 23, as a report-source visual only if needed to show the original report chart. Prefer the readable interactive charts built from the exact table values above as the primary data presentation. Do not use a raster screenshot instead of the interactive charts.

### Section 3: Temperature-field examples

Use only three representative SP contour figures, not all eight, to avoid repeating near-identical images:

- Figure 5.5 — 0.2 LPM, PDF page 24 (low-flow example).
- Figure 5.7 — 0.4 LPM, PDF page 26 (selected-flow example).
- Figure 5.12 — 0.9 LPM, PDF page 31 (high-flow example).

Caption each image with its exact flow rate and figure number. Preserve the temperature legend in each crop.

### Section 4: Why 0.4 LPM was selected

Show the selected Stage 2 operating point prominently:

- Total mass flow rate: **0.00725 kg/s**
- Volumetric flow rate: **0.4 LPM**
- Outlet temperature: **345.47 K**
- Temperature rise: **45.47 K**
- Wall heat rate: **1,401.5 W**
- Static pressure drop: **58,861 Pa** (about **58.9 kPa**)
- Hydraulic head: **5.51 m**
- Hydraulic power: **0.392 W**

Explain the report's decision:

- Below this flow, the heat rate is lower (790 W at 0.2 LPM).
- Above this flow, every step costs more pumping power than the previous step and returns less heat per added watt.
- The selected point is a compromise between heat transfer and pressure / pumping effort.
- It is not claimed to be an optimum because the weight assigned to pumping power is a design decision and the pump characteristic is not known.

Use **Figure 5.13 — added heat, added hydraulic power, and added heat per added watt of hydraulic power**, PDF page 32, as the visual companion to this explanation. Include the exact data below in an accessible table or chart:

| Flow step (kg/s) | Added Qw (W) | Added Phyd (W) | Added heat per added watt (W/W) |
|---|---:|---:|---:|
| 0.00363 → 0.00544 | 316 | 0.122 | 2,583 |
| 0.00544 → 0.00725 | 296 | 0.198 | 1,492 |
| 0.00725 → 0.00907 | 281 | 0.285 | 987 |
| 0.00907 → 0.01088 | 270 | 0.383 | 706 |
| 0.01088 → 0.01269 | 262 | 0.492 | 532 |
| 0.01269 → 0.01451 | 255 | 0.613 | 416 |
| 0.01451 → 0.01632 | 249 | 0.744 | 335 |

Emphasise the report's overall comparison: going from 0.4 to 0.9 LPM increases wall heat rate by 94% but increases hydraulic power by a factor of 7.4.

Use Figure 5.14 (PDF page 34) optionally as a secondary convergence visual, captioned **Monitors of the 0.4 LPM case**. The report says the outlet temperature monitor settles at 345.5 K after about 200 iterations and the pressure monitor settles after an initial transient. Do not treat the initial pressure transient as the final pressure result.

### Section 5: Stage 3 — nanofluid variants

Heading: **GO and GA at nominal 0.4 LPM**.

Keep this section visually and semantically separate from Stage 2. State:

- Both runs use an Eulerian multiphase model.
- Secondary phase concentration: 0.01 vol%.
- The two cases are EG+DW+GA and EG+DW+GO.
- The table values are the report's Stage 3 outputs.

Display:

| Quantity | EG+DW+GA | EG+DW+GO | Reported difference |
|---|---:|---:|---:|
| Outlet T, phase 1 (K) | 353.041 | 353.041 | 0.00003 K |
| Outlet T, phase 2 (K) | 354.072 | 354.071 | 0.001 K |
| Wall heat rate Qw (W) | 1,528.467 | 1,528.450 | 0.0011% |
| Static pressure drop ΔP (Pa) | 69,791.4 | 69,794.4 | 0.0043% |
| Head h (m) | 6.54 | 6.54 | — |
| Hydraulic power Phyd (W) | 0.4653 | 0.4653 | 0.004% |

Add the report's qualification: head is calculated using ρ = 1088 kg/m³ for comparison with Table 5.2, while the nanofluid density is slightly higher.

Use these source visuals:

- Figure 6.1 — Stage 3 results chart, PDF page 35.
- Figure 6.2 — static temperature of phase-1 coolant, EG+DW+GA, PDF page 36.
- Figure 6.3 — static temperature of phase-1 coolant, EG+DW+GO, PDF page 36.
- Figure 6.4 — Stage 3 monitors, PDF page 37, optional in a convergence / solution behaviour subsection.
- Figure 6.5 — Stage 3 residuals, PDF page 38, optional in the same subsection.

The explanatory copy must state that the GO and GA variants give practically the same reported outlet temperature, wall heat rate, and pressure drop, and that the report does not rank one variant above the other.

### Section 6: Non-negotiable Stage 2 / Stage 3 distinction

Place a visible data-integrity note directly below the Stage 3 results. Do not bury this note in a tooltip or footnote:

**These Stage 3 results are not a like-for-like comparison with the Stage 2 EG+DW result at 0.4 LPM.** The report records that the Stage 3 files show one inlet and two wall zones, whereas the Stage 2 files show two inlets and four wall zones. The difference may be due to geometry or flow split rather than the nanoparticle variant. Therefore, the report does not claim an improvement over EG+DW.

---

## 4.5 Discussion — `/discussion`

This page is essential. Present the report's interpretation and its warnings with the same prominence as the positive results.

### Section 1: Temperature behaviour

Explain that at 0.2 LPM the outlet reaches 353.2 K, within 20 K of the 373 K wall temperature; the report describes the coolant as almost saturated with heat and says the last part of the channel does little work. At 0.9 LPM the outlet is 340.7 K and the wall heat rate is 2,719 W. The outlet-temperature curve flattens above 0.7 LPM, with a decrease of less than 1 K per step.

### Section 2: Wall heat behaviour

Explain that the wall heat rate rises with flow because the coolant remains colder for a longer part of the path and the average wall-to-coolant temperature difference is larger. Added heat per step falls from 316 W at the first step to 249 W at the last step, a fall of about 21%.

### Section 3: Pressure and pumping trade-off

Explain that static pressure drop increases from 21.6 kPa to 194.0 kPa and hydraulic power grows even faster. Added heat per added watt of hydraulic power falls from about 2,583 W/W to about 335 W/W. Use the report's interpretation: the highest heat rate is not automatically the best operating point because the final flow-rate steps provide less additional heat for much more pumping effort.

### Section 4: Flow-rate scaling

Show the report's exponent table:

| Quantity | Value at 0.2 LPM | Value at 0.9 LPM | Exponent n |
|---|---:|---:|---:|
| Wall heat rate Qw (W) | 790 | 2,719 | 0.82 |
| Pressure drop ΔP (kPa) | 21.6 | 194.0 | 1.46 |
| Hydraulic power Phyd (W) | 0.072 | 2.91 | 2.46 |

Explain that the report calculates the exponent from `(quantity) ∝ ṁⁿ` using the first and last flow-rate values. Heat rate grows with an exponent below one; pressure drop grows faster than flow; hydraulic power grows faster still. State that the data do not locate an exact limiting flow.

### Section 5: Three operating regions

Show this table:

| Region | Flow (LPM) | Mass flow (kg/s) | Tout (K) | Qw (W) | ΔP (kPa) | Phyd (W) |
|---|---:|---:|---:|---:|---:|---:|
| Low | 0.2 | 0.00363 | 353.2 | 790 | 21.6 | 0.072 |
| Selected | 0.4 | 0.00725 | 345.5 | 1,401 | 58.9 | 0.392 |
| High | 0.9 | 0.01632 | 340.7 | 2,719 | 194.0 | 2.909 |

Interpret the regions as the report does:

- Low: smaller heat rate and coolant outlet close to wall temperature.
- Selected / middle: high heat rate while pumping power is still small.
- High: heat rate continues to rise, but each step costs much more pumping power.

### Section 6: Relevance to CPU cooling and data centres

Explain only the report's bounded interpretation: at 0.4 LPM the head is about 5.5 m and hydraulic power about 0.39 W; at 0.9 LPM the head is about 18 m and hydraulic power about 2.9 W for about 94% more heat. A higher-power chip may require higher flow or a higher outlet temperature, and in a data centre pumping cost is multiplied across processors. Explicitly state that the project did not run a data-centre simulation and does not establish a general data-centre design result.

### Section 7: Contradictions in the data

Display all eight report contradictions. Use an expandable table or eight clearly numbered cards, but make the full text accessible without requiring a hover action.

1. **Specific-heat / energy-balance mismatch:** `Qw / (ṁΔT)` gives 4,089–4,251 J/kg·K, around 20–25% above the 3,410 J/kg·K value entered in Fluent. The outlet temperature is area-weighted and may differ from a mixed-mean temperature. The report keeps both `Qw` and `Tout` as read from Fluent.
2. **Stage 2 / Stage 3 mismatch:** Stage 3 at nominal 0.4 LPM reports 69.8 kPa and 1,528 W; Stage 2 reports 58.9 kPa and 1,401 W. Stage 3 has one inlet and two wall zones, while Stage 2 has two inlets and four wall zones. The report does not compare these stages or claim nanofluid improvement.
3. **GO / GA properties versus outputs:** thermal conductivity and viscosity differ between GO and GA, but their output pressure, heat, and temperature results differ by less than 0.005%. The report ranks neither variant.
4. **Nanofluid conductivity inputs:** the reported conductivity gains (+45.8% for GO and +72.3% for GA) exceed the approximately 21% gain cited for graphene nanoplatelets in EG at 0.5 vol%, although the concentration here is 0.01 vol%. The report uses the values entered in Fluent and flags them for review.
5. **Secondary-phase conservation:** outlet secondary-phase volume fraction is about `8.65 × 10⁻⁵` compared with `1 × 10⁻⁴` at the inlet; phase-2 mass imbalance is 0.46% for GA and 0.54% for GO. The report notes this as a limitation because the secondary phase is not fully conserved.
6. **Dual-Path reference result:** DP has almost the same pressure drop as UP (54,079 Pa versus 54,287 Pa) but about twice the heat rate. A two-path layout might be expected to need less pressure if the flow is shared. DP remains a reference and is not ranked.
7. **Incorrect Fluent case label:** a case titled “0.2 LPM” carries the flow of 0.4 LPM (`0.00362667 kg/s` through each of two inlets). The report plots the case at 0.4 LPM based on the entered mass flow, not the case title.
8. **GO density discrepancy between documents:** the report's data use 1097 kg/m³, while some earlier presentation slides used 1097.5 kg/m³. The report uses 1097 kg/m³.

### Section 8: Limitations

Show these as explicit limitations, not hidden footnotes:

1. The walls are fixed at 373 K and the domain is fluid-only; this does not represent the 253 W processor load.
2. The work is numerical. Mesh-independence study, y+ check, and experimental comparison remain future work.
3. Nanofluid properties are used as entered in Fluent.
4. A like-for-like EG+DW baseline using the Stage 3 geometry and flow split is absent, so no improvement over the base coolant can be claimed.
5. Channel depth is not annotated; therefore hydraulic diameter, Reynolds number, and heat-transfer coefficient are not reported.

### Section 9: Future work

Show the three future-work items from Chapter 9:

1. Run EG+DW at the Stage 3 geometry and flow split to create a like-for-like baseline for the nanofluids.
2. Carry out a mesh-independence study and compare pressure drop and wall heat rate with an experiment.
3. Replace the fixed wall-temperature condition with a conjugate model and the 253 W processor heat load.

### Section 10: Conclusion

Use a concise numbered conclusion based on Chapter 9:

1. SP had 28.9 kPa pressure drop compared with 54.3 kPa for UP at the same nominal flow, and a higher wall heat rate (956 W against 614 W); SP was selected for the flow-rate study.
2. Across 0.2–0.9 LPM, outlet temperature fell from 353.2 K to 340.7 K, wall heat rate rose from 790 W to 2,719 W, and pressure drop rose from 21.6 kPa to 194.0 kPa.
3. Hydraulic power rose from 0.072 W to 2.91 W; added heat per added watt fell from about 2,583 to about 335 W/W.
4. 0.4 LPM was selected as a compromise: approximately 1,401 W wall heat rate, 345.5 K outlet temperature, 58.9 kPa pressure drop, 5.5 m head, and 0.39 W hydraulic power.
5. GO and GA gave practically identical Stage 3 results; neither is ranked and no improvement over EG+DW is claimed.
6. The fixed wall-temperature boundary condition and missing like-for-like EG+DW baseline must be kept in view when interpreting the results.

---

## 4.6 Team — `/team`

### Section 1: Project identity

Display:

- **Senior Design Project (20EMEW401)**
- **Nanofluid-Cooled Microchannel Heat Sink for Intel Core i9-14900K Thermal Management**
- **Bachelor of Engineering in Mechanical Engineering**
- **Department of Mechanical Engineering**
- **KLE Technological University, Vidyanagar, Hubballi 580031**
- **Academic year 2026–27**

### Section 2: Project team

Display the three names exactly as printed on the title page:

- Swaroop Biradar
- Vivek Padi
- Vishal Chavannavar

Do not add fabricated roles such as frontend developer, CFD lead, CAD lead, project manager, or researcher. The report does not assign individual responsibilities. Do not show SRNs.

### Section 3: Project guides

Display:

- Dr. N.R. Banapuramath — Guide
- Dr. Narayan Swamy — Guide

### Section 4: Department leadership and acknowledgement

Display **Dr. G U Raju — Head of Department** as stated in the certificate. An optional acknowledgement paragraph may state that the report thanks project reviewers, the guides, Dr. G U Raju, and faculty members of the Mechanical Engineering Department. Do not invent the names of reviewers or other faculty members.

### Images

The report provides no individual portraits. Do not use generated headshots, stock portraits, avatars that imply real likeness, or fabricated personal illustrations. The KLE Technological University logo may be cropped from the cover page (PDF page 1) and used only if the crop is clean and legible. Do not fetch a replacement logo from an external source.

---

## 4.7 References — `/references`

Present the complete bibliography below. Preserve authors, publication titles, journal / proceedings information, volume, issue, pages, article numbers, and years as recorded in the report. Use a clean numbered reference list; do not add abstracts, DOI links, or external URLs not present in the report.

1. Al-Baghdadi, M. A. R. S., Noor, Z. M. H., Zeiny, A. et al., “CFD analysis of a nanofluid-based microchannel heat sink,” *Thermal Science and Engineering Progress* 20, 100685 (2020).
2. Al-Neama, A. F., Kapur, N., Summers, J. and Thompson, H. M., “An experimental and numerical investigation of the use of liquid flow in serpentine microchannels for microelectronics cooling,” *Applied Thermal Engineering* 116, 709–723 (2017).
3. Alfaryjat, A. et al., “Experimental investigation of thermal and pressure performance in computer cooling systems using different types of nanofluids,” *Nanomaterials* 9(9), 1231 (2019).
4. Ambreen, T., Saleem, A. and Park, C. W., “Homogeneous and multiphase analysis of nanofluids containing nonspherical MWCNT and GNP nanoparticles considering the influence of interfacial layering,” *Nanomaterials* 11(2), 277 (2021).
5. Cabaleiro, D. et al., “Heat transfer capability of (ethylene glycol + water)-based nanofluids containing graphene nanoplatelets: design and thermophysical profile,” *Nanoscale Research Letters* 12, 53 (2017).
6. Choi, S. U. S. and Eastman, J. A., “Enhancing thermal conductivity of fluids with nanoparticles,” ASME FED-Vol. 231/MD-Vol. 66, pp. 99–105 (1995).
7. Ijam, A., Saidur, R., Ganesan, P. and Golsheikh, A. M., “Stability, thermo-physical properties, and electrical conductivity of graphene oxide-deionized water/ethylene glycol based nanofluid,” *International Journal of Heat and Mass Transfer* 87, 92–103 (2015).
8. Intel Corporation, “Intel Core i9-14900K Processor, product specifications,” Intel Product Specifications (ARK).
9. Jaffal, H. M., Freegah, B., Hussain, A. A. and Hasan, A., “Effect of the fluid flow fragmentation on the hydrothermal performance enhancement of a serpentine mini-channel heat sink,” *Case Studies in Thermal Engineering* 24, 100866 (2021).
10. Japar, W. M. A. A., Sidik, N. A. C., Saidur, R., Asako, Y. and Yusof, S. N. A., “A review of passive methods in microchannel heat sink application through advanced geometric structure and nanofluids,” *Nanotechnology Reviews* 9(1), 1192–1216 (2020).
11. Kalteh, M., Abbassi, A., Saffar-Avval, M. and Harting, J., “Eulerian–Eulerian two-phase numerical simulation of nanofluid laminar forced convection in a microchannel,” *International Journal of Heat and Fluid Flow* 32(1), 107–116 (2011).
12. Khetib, Y. et al., “Simulation of alumina/water nanofluid flow in a micro-heatsink with wavy microchannels: impact of two-phase and single-phase nanofluid models,” *Frontiers in Energy Research* 9, 760201 (2021).
13. Marzban, F., Marzban, M., Mohammadzadeh, K. and Davoodabadi Farahani, S., “Comparative study of two-phase flow approaches for modeling conjugate heat transfer in a three-dimensional wavy microchannel-heat sink with CuO-water nanofluid,” *Advances in Mechanical Engineering* 16 (2024).
14. Menter, F. R., “Two-equation eddy-viscosity turbulence models for engineering applications,” *AIAA Journal* 32(8), 1598–1605 (1994).
15. Moraveji, M. K. and Ardehali, R. M., “CFD modeling (comparing single and two-phase approaches) on thermal performance of Al2O3/water nanofluid in mini-channel heat sink,” *International Communications in Heat and Mass Transfer* 44, 157–164 (2013).
16. Selvam, C., Lal, D. M. and Harish, S., “Thermal conductivity enhancement of ethylene glycol and water with graphene nanoplatelets,” *Thermochimica Acta* 642, 32–38 (2016).
17. Tuckerman, D. B. and Pease, R. F. W., “High-performance heat sinking for VLSI,” *IEEE Electron Device Letters* 2(5), 126–129 (1981).

Do not add new literature or citations. Use these 17 references only.

---

## 5. Image and figure asset plan

All project-specific visuals must come from the supplied report PDF. Extract each figure as a clean image crop from the PDF page; do not use a full-page screenshot as a website image. Remove surrounding page whitespace only. Do not crop away the figure title when the title is needed for identification, axes, scale bars, temperature legends, labels, or important inlet / outlet indicators.

Use descriptive local filenames under `public/images/report/`:

| Local asset filename | Exact source in report | Required usage |
|---|---|---|
| `kle-technological-university-logo.png` | Cover page, PDF page 1 | Optional institutional mark in site header or Team page; use only if legible after cropping. |
| `figure-3-1-work-plan.png` | Figure 3.1, PDF page 14 | Methodology workflow. |
| `figure-4-1-uni-path.png` | Figure 4.1, PDF page 18 | UP geometry card. |
| `figure-4-2-dual-path.png` | Figure 4.2, PDF page 18 | DP geometry card. |
| `figure-4-3-staggered-path.png` | Figure 4.3, PDF page 19 | Homepage hero and SP geometry card. |
| `figure-4-4-meshes.png` | Figure 4.4, PDF page 19 | Mesh section; preserve all four subfigures. |
| `figure-5-1-uni-path-temperature.png` | Figure 5.1, PDF page 20 | Stage 1 UP contour. |
| `figure-5-2-dual-path-temperature.png` | Figure 5.2, PDF page 21 | Stage 1 DP contour. |
| `figure-5-3-staggered-path-temperature.png` | Figure 5.3, PDF page 22 | Stage 1 SP contour. |
| `figure-5-5-sp-temperature-02-lpm.png` | Figure 5.5, PDF page 24 | Low-flow representative contour. |
| `figure-5-7-sp-temperature-04-lpm.png` | Figure 5.7, PDF page 26 | Selected-flow representative contour. |
| `figure-5-12-sp-temperature-09-lpm.png` | Figure 5.12, PDF page 31 | High-flow representative contour. |
| `figure-5-13-incremental-tradeoff.png` | Figure 5.13, PDF page 32 | Added heat / added pumping-power trade-off. |
| `figure-5-14-04-lpm-monitors.png` | Figure 5.14, PDF page 34 | Optional convergence-monitor illustration. |
| `figure-6-1-nanofluid-results.png` | Figure 6.1, PDF page 35 | Stage 3 GO / GA output comparison. |
| `figure-6-2-ga-temperature.png` | Figure 6.2, PDF page 36 | GA phase-1 temperature contour. |
| `figure-6-3-go-temperature.png` | Figure 6.3, PDF page 36 | GO phase-1 temperature contour. |
| `figure-6-4-stage-3-monitors.png` | Figure 6.4, PDF page 37 | Optional Stage 3 convergence behaviour. |
| `figure-6-5-stage-3-residuals.png` | Figure 6.5, PDF page 38 | Optional Stage 3 residual plot. |

### Image handling rules

- Preserve source figure numbering in captions, for example **Figure 4.3 — Staggered-Path (SP) layout**.
- Add meaningful alt text describing what is actually visible. Do not use alt text to make claims that the figure does not prove.
- Do not stretch, skew, recolour, or redraw the report images.
- Use `next/image` for local raster assets and provide appropriate dimensions / responsive sizing.
- If a source crop is too low-resolution for a large display, show it at a sensible size rather than using AI upscaling that changes technical detail.
- Do not create a fictitious photograph of the Intel processor, a pump, liquid flow, a data centre, laboratory equipment, or team members.
- Do not use external stock imagery, generated imagery, or unrelated decorative illustrations.
- Recharts should be used for interactive charts generated from the actual report tables. The report's own chart images may be shown as supporting source figures, but they must not replace readable data tables or accessible charts.

---

## 6. Typed content and component organisation

Keep the implementation modular and predictable. Use a structure equivalent to:

```text
src/
  app/
    layout.tsx
    page.tsx
    project/page.tsx
    methodology/page.tsx
    results/page.tsx
    discussion/page.tsx
    team/page.tsx
    references/page.tsx
    not-found.tsx
    globals.css
  components/
    site-header.tsx
    site-footer.tsx
    page-heading.tsx
    section-heading.tsx
    metric-card.tsx
    figure.tsx
    data-table.tsx
    stage-card.tsx
    flow-rate-charts.tsx
    stage-three-chart.tsx
    scope-note.tsx
  data/
    project.ts
    methodology.ts
    results.ts
    references.ts
  types/
    project.ts
public/
  images/
    report/
      ...report figure crops...
```

The names above are the expected organisation. Small implementation-level adjustments are acceptable only when they do not change routes, content, or responsibilities.

### Data rules

- Put all numerical values in typed data objects in `src/data/results.ts`.
- Keep the Stage 1, Stage 2, and Stage 3 data as separate named data sets. Never merge them into one undifferentiated array.
- Keep source figure number, PDF page, caption, image path, and alt text together in a figure metadata object or equivalent.
- Store units explicitly in labels and chart axis titles. Do not rely on visitors to infer units.
- For display conversions such as Pa to kPa, convert only in the chart formatter / presentation layer. Keep the source value in Pa in the canonical data.
- Mark the 0.3 LPM outlet temperature as approximate in the data model and reflect that status in both the table and chart tooltip.
- Preserve the dash / unavailable value for DP hydraulic power; do not infer it.
- Never calculate or display a nanofluid improvement percentage relative to Stage 2. The report does not support that comparison.

### Reusable components

- `SiteHeader`: global responsive route navigation and active route state.
- `SiteFooter`: institutional footer and route navigation.
- `PageHeading`: consistent title / intro block for each route.
- `MetricCard`: metric value, label, unit, and optional context.
- `Figure`: local report figure, figure number, caption, and alt text.
- `DataTable`: accessible responsive table with header associations and clear numeric alignment.
- `StageCard`: Stage 1 / Stage 2 / Stage 3 summary.
- `ScopeNote`: prominent limitation / interpretation panel.
- `FlowRateCharts`: Stage 2 chart group.
- `StageThreeChart`: optional rendering of the GA / GO values using clearly labelled Stage 3 data only.

Do not create abstractions that obscure the content or make simple report sections difficult to maintain.

---

## 7. Interaction and visual behaviour

Follow the precise visual styling in `design.md`. The implementation must still satisfy these interaction behaviours:

- All route links work and show an active state.
- Header navigation works by keyboard and touch.
- Charts have readable axis labels, units, legends, and tooltips.
- Chart tooltips show the flow rate and the exact metric values. The 0.3 LPM outlet temperature tooltip must include **approximate**.
- The 0.4 LPM Stage 2 data point is visibly identified as the selected operating compromise.
- Tables remain readable on mobile. Use horizontal overflow only as a controlled fallback for genuinely wide numerical tables; do not shrink text until it is illegible.
- Figures preserve their natural aspect ratio and can be opened larger only if `design.md` specifies a lightbox / zoom interaction.
- Any accordions used for the eight contradictions must work with keyboard controls and must not hide the section heading or its summary.
- Provide a useful `not-found.tsx` page with a link back to Overview.
- Avoid decorative animations that delay the content or interfere with reading technical material.

---

## 8. SEO and accessibility

Use report-derived metadata only:

- Site title: **Nanofluid-Cooled Microchannel Heat Sink for Intel Core i9-14900K Thermal Management**.
- Description: a factual one-sentence description that this is a numerical study of serpentine microchannel layouts, flow-rate effects, and two nanofluid variants using ANSYS Fluent.
- Open Graph title / description should use the same factual wording.
- Use one H1 per route and a logical heading hierarchy.
- Add alt text to every meaningful image. Mark purely decorative UI elements as decorative.
- Use semantic tables with column headers; provide text summaries for charts so the trend is not conveyed by colour alone.
- Ensure contrast, keyboard navigation, and reduced-motion behaviour follow `design.md` and accessibility best practices.
- Do not add unsupported structured-data claims such as job title, company, employer, product availability, or commercial services.

---

## 9. Quality assurance checklist — completion is not optional

Before reporting completion, verify every item below.

### Source accuracy

- [ ] The exact project title, course code, academic year, department, university, student names, and guide names match the report.
- [ ] All seven routes contain the content specified in this file.
- [ ] All numerical values match the report tables and are labelled with units.
- [ ] The 0.3 LPM outlet temperature is marked approximate.
- [ ] DP is clearly marked reference-only and is not ranked.
- [ ] The 0.4 LPM point is described as a compromise, never as an optimum.
- [ ] Stage 3 is not presented as an improvement over Stage 2 EG+DW.
- [ ] GO and GA are not ranked.
- [ ] The fixed 373 K wall temperature and lack of experimental validation are clearly disclosed.
- [ ] The site does not claim that the simulated heat rate equals the 253 W processor load.
- [ ] The eight contradictions, limitations, and three future-work items are present.
- [ ] All 17 references are present and in the same bibliographic form as the report.
- [ ] No unsupported biography, personal role, contact detail, team number, result, source, or application has been added.
- [ ] Student SRNs are not published.

### Asset accuracy

- [ ] Every report image is extracted from the exact cited PDF page and figure number.
- [ ] Figure crops preserve all relevant labels, axes, legends, scale bars, and geometry details.
- [ ] No stock, generated, or unrelated technical images are used.
- [ ] All image files load from local paths.
- [ ] Each figure has a factual caption and useful alt text.

### Functionality and deployment

- [ ] All seven routes load directly and through navigation.
- [ ] Responsive behaviour works at mobile, tablet, and desktop widths.
- [ ] Charts render in the production build and tooltips display correct values.
- [ ] Tables are accessible and remain readable on small screens.
- [ ] Keyboard navigation and focus states work.
- [ ] There are no broken links, missing assets, console errors, or hydration errors.
- [ ] `npm run build` completes successfully.
- [ ] The app uses the standard Next.js deployment configuration and is ready for Vercel import.

---

## 10. Final instruction to the coding agent

Implement the site now. Do not return a design proposal, a partial scaffold, or a list of questions. Read `design.md`, use the supplied report PDF for every project-specific statement and image, implement all seven routes and all specified content, run the build, and fix the implementation until the quality-assurance checklist is satisfied. If an essential source asset or one of the two input files is genuinely unavailable in the agent's workspace, report that precise blocker instead of fabricating a replacement.
