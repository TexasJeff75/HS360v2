// Content from "The Reference Lab Guide" (HealthSpan360 Reference Laboratory, mock-up of 28 Dec 2026).
// Keep wording in step with the guide. Confirm every fact before this goes live.

export type Tube = 'SST' | 'EDTA';

export interface LabTest {
  name: string;
  alias?: string;
  measures: string;
  tube: Tube;
  notes?: string;
  fasting?: boolean;
}

export interface LabSection {
  id: string;
  number: number;
  title: string;
  summary: string;
  tests: LabTest[];
  callout?: { title: string; body: string };
}

export const LAB_FACTS = {
  clia: '45D2326543',
  address: '16922 Telge Rd, Suite 2K, Cypress, TX 77429',
  phone: '1-877-GO-HS360 (1-877-464-7360)',
  email: 'info@hs360.co',
  ordering: 'StratusDX',
};

export const LAB_STATS = [
  { value: '5', label: 'testing areas' },
  { value: '40+', label: 'clinical and core lab tests' },
  { value: '8', label: 'molecular PCR panels' },
  { value: '63 / 71', label: 'urine / oral fluid drug analytes' },
  { value: '300', label: 'allergens on ALEX\u00B3' },
  { value: '35', label: 'pharmacogenomic genes' },
];

export const TUBES: Record<Tube, { label: string; sample: string; dot: string; chip: string }> = {
  SST: { label: 'SST \u00B7 Gold', sample: 'Serum', dot: 'bg-amber-400', chip: 'bg-amber-50 text-amber-800 ring-amber-200' },
  EDTA: { label: 'EDTA \u00B7 Lavender', sample: 'Whole blood', dot: 'bg-violet-400', chip: 'bg-violet-50 text-violet-800 ring-violet-200' },
};

export const CLINICAL_SECTIONS: LabSection[] = [
  {
    id: 'cardio-metabolic',
    number: 1,
    title: 'Cardiovascular and Metabolic',
    summary: 'Blood sugar and insulin, lipids, cardiovascular markers, and inflammation',
    tests: [
      { name: 'Hemoglobin A1c', alias: 'HbA1c', measures: 'The percentage of hemoglobin with glucose attached. It reflects average blood glucose over roughly the previous 2 to 3 months.', tube: 'EDTA', notes: 'Fasting not required. Estimated average glucose (eAG) is calculated.' },
      { name: 'Glucose', alias: 'Fasting', measures: 'Glucose in serum at the time of the draw.', tube: 'SST', fasting: true, notes: 'Spin within 2 hours: cells in an unspun tube keep consuming glucose.' },
      { name: 'Insulin', alias: 'Fasting', measures: 'The hormone that moves glucose from the blood into cells, measured in the fasting state.', tube: 'SST', fasting: true, notes: 'The reference range applies to fasting specimens only.' },
      { name: 'C-peptide', measures: 'A fragment released in equal amounts with insulin, so it reflects the body\u2019s own insulin production.', tube: 'SST', notes: 'Record fasting status on the requisition.' },
      { name: 'Lipid panel', alias: 'Standard', measures: 'Total cholesterol, LDL cholesterol, HDL cholesterol, and triglycerides.', tube: 'SST', fasting: true, notes: 'Reported with the lipid ratios.' },
      { name: 'Apolipoprotein B', alias: 'ApoB', measures: 'The protein on every LDL and VLDL particle, so it counts cholesterol-carrying particles.', tube: 'SST', notes: 'ApoB ratios report when a lipid panel is on the same order.' },
      { name: 'Lipoprotein(a)', alias: 'Lp(a)', measures: 'An LDL-like particle with an extra protein attached. Largely inherited and fairly stable over a lifetime.', tube: 'SST', notes: 'Fasting not required.' },
      { name: 'Homocysteine', measures: 'An amino acid from methionine metabolism; its level depends on vitamin B12, folate, and B6.', tube: 'SST', notes: 'Spin promptly.' },
      { name: 'hs-CRP', alias: 'High-sensitivity C-reactive protein', measures: 'C-reactive protein measured down to very low levels, a general marker of low-grade inflammation.', tube: 'SST', notes: 'hs-CRP/albumin ratio is calculated with the CMP.' },
      { name: 'Uric acid', measures: 'The end product of purine breakdown, cleared mainly by the kidneys.', tube: 'SST', notes: 'Uric acid/HDL ratio is calculated with a lipid panel.' },
    ],
    callout: {
      title: 'Calculated indices',
      body: 'HOMA-IR, TyG index, QUICKI and eAG are calculated automatically from results on the same specimen. They are not separate tests, and they report only when every input is present.',
    },
  },
  {
    id: 'kidney',
    number: 2,
    title: 'Kidney Function',
    summary: 'Creatinine, eGFR, BUN, and cystatin C',
    tests: [
      { name: 'Creatinine and eGFR', alias: 'In the CMP, BMP, and Renal Function Panel', measures: 'A waste product of muscle metabolism. eGFR estimates kidney filtration (CKD-EPI 2021).', tube: 'SST', notes: 'Also orderable as a standalone creatinine.' },
      { name: 'BUN', alias: 'Blood urea nitrogen', measures: 'A waste product of protein breakdown that the kidneys clear.', tube: 'SST', notes: 'BUN/creatinine ratio is calculated.' },
      { name: 'Cystatin C', measures: 'A small protein filtered by the kidneys, less affected by muscle mass and diet than creatinine.', tube: 'SST', notes: 'Can be drawn on the same SST as creatinine.' },
    ],
  },
  {
    id: 'vitamins',
    number: 3,
    title: 'Vitamins and Nutrients',
    summary: 'Vitamin D, vitamin B12, folate, and magnesium',
    tests: [
      { name: 'Vitamin D', alias: '25-hydroxy', measures: '25-hydroxyvitamin D, the standard measure of vitamin D status.', tube: 'SST', notes: 'Fasting not required.' },
      { name: 'Vitamin B12', measures: 'Cobalamin, needed for red blood cell production and nerve function.', tube: 'SST', notes: 'Fasting not required.' },
      { name: 'Folate', alias: 'Serum', measures: 'Folate in serum, reflecting recent dietary intake more than long-term stores.', tube: 'SST', notes: 'Often ordered with vitamin B12.' },
      { name: 'Magnesium', alias: 'Serum', measures: 'Magnesium circulating in serum.', tube: 'SST', notes: 'Draw on the SST with other chemistry tests.' },
      { name: 'Magnesium', alias: 'RBC', measures: 'Magnesium inside red blood cells.', tube: 'EDTA', notes: 'Order as RBC magnesium. Do not centrifuge the EDTA tube.' },
    ],
  },
  {
    id: 'thyroid',
    number: 4,
    title: 'Thyroid',
    summary: 'From the brain signal to the immune markers',
    tests: [
      { name: 'TSH', alias: 'Thyroid stimulating hormone', measures: 'The pituitary hormone that signals the thyroid to make hormone; the usual first thyroid test.', tube: 'SST', notes: 'Pregnancy (trimester) ranges print in the result notes.' },
      { name: 'Free T4', measures: 'The unbound, biologically available fraction of T4.', tube: 'SST', notes: 'Trimester ranges print in the result notes.' },
      { name: 'Free T3', measures: 'The unbound fraction of T3, the active thyroid hormone.', tube: 'SST' },
      { name: 'Total T4 and total T3', measures: 'Bound plus unbound T4 and T3.', tube: 'SST', notes: 'Included in the Thyroid Panel.' },
      { name: 'TPO antibodies', measures: 'Antibodies against thyroid peroxidase.', tube: 'SST' },
      { name: 'TgAb', alias: 'Thyroglobulin antibodies', measures: 'Antibodies against thyroglobulin.', tube: 'SST', notes: 'Included in the Thyroid Panel.' },
    ],
  },
  {
    id: 'hormones',
    number: 5,
    title: 'Hormones',
    summary: 'Reproductive and adrenal hormones and the ratios calculated from them',
    tests: [
      { name: 'FSH', measures: 'A pituitary hormone that drives ovarian follicle growth and sperm production.', tube: 'SST', notes: 'Phase- and menopause-specific ranges print in the result notes.' },
      { name: 'LH', measures: 'A pituitary hormone that triggers ovulation and signals the testes to make testosterone.', tube: 'SST', notes: 'Phase- and menopause-specific ranges print in the result notes.' },
      { name: 'Testosterone, total', measures: 'All testosterone in the blood, bound and unbound.', tube: 'SST' },
      { name: 'Testosterone, free', measures: 'The unbound fraction of testosterone.', tube: 'SST', notes: 'Calculated from total testosterone, SHBG, and albumin on the same SST.' },
      { name: 'Estradiol', alias: 'Sensitive (E2)', measures: 'The main estrogen, measured with a sensitive assay.', tube: 'SST', notes: 'Phase- and menopause-specific ranges print in the result notes.' },
      { name: 'Progesterone', alias: 'P4', measures: 'A hormone produced after ovulation and during pregnancy.', tube: 'SST', notes: 'Phase and pregnancy ranges print in the result notes.' },
      { name: 'SHBG', alias: 'Sex hormone binding globulin', measures: 'A carrier protein that controls how much testosterone and estradiol is free.', tube: 'SST', notes: 'Used in free testosterone and FAI.' },
      { name: 'DHEA-S', measures: 'An adrenal androgen and the most abundant circulating steroid.', tube: 'SST', notes: 'Flags use adult ranges.' },
      { name: 'Prolactin', measures: 'A pituitary hormone involved in milk production.', tube: 'SST', notes: 'Stress and time of collection can affect the level.' },
      { name: 'Cortisol', measures: 'The main stress hormone; highest in the morning.', tube: 'SST', notes: 'The range reflects a morning collection. Record the draw time.' },
    ],
  },
  {
    id: 'tumor-markers',
    number: 6,
    title: 'Tumor Markers',
    summary: 'PSA, CA 125, and CEA',
    tests: [
      { name: 'PSA, total', alias: 'Prostate-specific antigen', measures: 'A protein made by the prostate gland.', tube: 'SST', notes: 'Included in the General Wellness Panel.' },
      { name: 'CA 125', alias: 'Cancer antigen 125', measures: 'A glycoprotein released by several tissues.', tube: 'SST' },
      { name: 'CEA', alias: 'Carcinoembryonic antigen', measures: 'A glycoprotein made in small amounts by adult tissues.', tube: 'SST' },
    ],
    callout: {
      title: 'Method-specific results',
      body: 'Tumor-marker values depend on the assay. When following results over time, compare results from the same laboratory and method.',
    },
  },
  {
    id: 'blood-count',
    number: 7,
    title: 'Blood Count, Iron, and Chemistry',
    summary: 'The CBC, metabolic panels, liver enzymes, and iron studies',
    tests: [
      { name: 'CBC with differential', measures: 'Red cells, white cells, and platelets, with the five white-cell types.', tube: 'EDTA', notes: 'Invert 8 to 10 times; never centrifuge. Must arrive within 48 hours.' },
      { name: 'CMP', alias: 'Comprehensive metabolic panel', measures: 'Glucose, kidney function, electrolytes, calcium, protein, and liver tests.', tube: 'SST', notes: 'Reports A/G ratio, BUN/creatinine ratio, eGFR, and corrected calcium.' },
      { name: 'GGT', alias: 'Gamma-glutamyl transferase', measures: 'A liver and bile-duct enzyme that complements ALT, AST, and ALP.', tube: 'SST', notes: 'Included in the Hepatic Function Panel.' },
      { name: 'Ferritin', measures: 'The protein that stores iron; tracks iron stores and rises with inflammation.', tube: 'SST' },
      { name: 'Iron, total', measures: 'Iron circulating in serum at the time of the draw.', tube: 'SST', notes: 'Included in the Iron Panel.' },
      { name: 'UIBC and TIBC', measures: 'The unused and total iron-binding capacity of transferrin.', tube: 'SST', notes: 'TIBC prints as a calculated result.' },
      { name: 'Transferrin saturation', alias: 'TSAT', measures: 'The percentage of iron-binding capacity in use.', tube: 'SST', notes: 'Calculated.' },
    ],
  },
];

export const PANELS: { name: string; components: string; tubes: Tube[]; fasting?: boolean }[] = [
  { name: 'Standard Lipid Panel', components: 'Total cholesterol, LDL-C, HDL-C, triglycerides', tubes: ['SST'], fasting: true },
  { name: 'Advanced Lipid Panel', components: 'ApoB, Lp(a)', tubes: ['SST'] },
  { name: 'Inflammatory & Metabolic Markers', components: 'hs-CRP, homocysteine, HbA1c, fasting insulin, vitamin B12, folate, uric acid', tubes: ['SST', 'EDTA'] },
  { name: 'General Wellness Panel', components: 'CBC with differential, CMP, lipid panel, vitamin D, TSH, free T3, free T4, ferritin, free testosterone, FSH, PSA', tubes: ['SST', 'EDTA'] },
  { name: 'BMP / CMP', components: 'Basic or comprehensive metabolic panel', tubes: ['SST'] },
  { name: 'Hepatic Function Panel', components: 'ALT, AST, ALP, albumin, total protein, total and direct bilirubin, GGT', tubes: ['SST'] },
  { name: 'Renal Function Panel', components: 'BUN, creatinine, sodium, potassium, chloride, CO2, calcium, phosphorus', tubes: ['SST'] },
  { name: 'Electrolyte Panel', components: 'Sodium, potassium, chloride, CO2', tubes: ['SST'] },
  { name: 'Iron Panel', components: 'Iron, TIBC, ferritin, with transferrin saturation', tubes: ['SST'] },
  { name: 'Thyroid Panel', components: 'TSH, free T4, free T3, total T4, total T3, TgAb', tubes: ['SST'] },
  { name: 'Basic Hormone Panel', components: 'Total and free testosterone, estradiol, progesterone, cortisol, LH, FSH, SHBG, DHEA-S, prolactin', tubes: ['SST'] },
  { name: 'Metabolic Panel (Custom)', components: 'Fasting insulin, fasting glucose, HbA1c', tubes: ['SST', 'EDTA'], fasting: true },
  { name: 'Diabetes Panel', components: 'HbA1c, fasting glucose, fasting insulin, CMP, lipid panel, ApoB, hs-CRP', tubes: ['SST', 'EDTA'], fasting: true },
];

export const PCR_PANELS = [
  { code: 'UTI', name: 'Urinary Tract Infection', targets: 44, specimen: 'Clean-catch urine in a BD Vacutainer\u00AE boric acid tube (gray)', resistance: '11 resistance genes' },
  { code: 'RPP', name: 'Respiratory Pathogen', targets: 35, specimen: 'NP or OP flocked swab in DNA transport media', resistance: 'mecA (MRSA)' },
  { code: 'WND', name: 'Wound', targets: 44, specimen: 'Wound swab, deep tissue preferred, in DNA transport media', resistance: '11 resistance genes' },
  { code: 'STI', name: 'Sexually Transmitted Infection', targets: 13, specimen: 'Cervical, vaginal, or genital swab, or urine' },
  { code: 'VAG', name: 'Vaginal Health', targets: 33, specimen: 'Cervical or vaginal swab in DNA transport media' },
  { code: 'HPV', name: 'HPV, high-risk genotypes', targets: 14, specimen: 'Cervical swab, or co-collected with Pap' },
  { code: 'GI', name: 'Gastrointestinal', targets: 24, specimen: 'Stool by swab: FecalSwab\u00AE System for Enteric Bacteria' },
  { code: 'NF', name: 'Nail / Fungal', targets: 18, specimen: 'Nail clippings or scrapings in a sealed container' },
];

export const TOXICOLOGY = [
  { name: 'Urine Toxicology', analytes: 63, method: 'LC-MS/MS screen plus confirmation on the same specimen.', specimen: 'Clean-catch urine in a BD Vacutainer\u00AE or Kaashi Scientific cup, transferred into evacuated tubes without additives.' },
  { name: 'Oral Fluid Toxicology', analytes: 71, method: 'LC-MS/MS confirmation.', specimen: 'Saliva collected with the Quantisal\u00AE device (about 1 mL, blue adequacy indicator) and sealed in its buffer tube.' },
];

export const STABILITY = [
  { specimen: 'EDTA \u00B7 Lavender (whole blood)', usedFor: 'CBC, HbA1c, RBC magnesium', store: 'Refrigerate 2\u20138\u00B0C', transport: 'On ice', limit: '48 hours, send same day' },
  { specimen: 'SST \u00B7 Gold (serum)', usedFor: 'Chemistry, immunoassay, allergy', store: 'Spin, then 2\u20138\u00B0C', transport: 'On ice', limit: '7 days after centrifuge, send same day' },
  { specimen: 'Swab in DNA media', usedFor: 'RPP, STI, HPV, VAG, Wound', store: 'Refrigerate', transport: 'Cool packs', limit: '7 days refrigerated' },
  { specimen: 'FecalSwab\u00AE tube', usedFor: 'GI', store: 'Refrigerate', transport: 'Cool packs', limit: '7 days refrigerated' },
  { specimen: 'Urine, boric acid tube', usedFor: 'UTI', store: 'Refrigerate', transport: 'Cool packs', limit: '7 days refrigerated' },
  { specimen: 'Nail clippings or scrapings', usedFor: 'Nail / Fungal', store: 'Refrigerate', transport: 'Cool packs', limit: '7 days refrigerated' },
  { specimen: 'Urine, evacuated tubes', usedFor: 'Urine toxicology', store: 'Refrigerate', transport: 'Cool packs', limit: 'Ship promptly; see tube insert' },
  { specimen: 'Oral fluid, Quantisal\u00AE tube', usedFor: 'Oral fluid toxicology', store: 'Refrigerate promptly', transport: 'Cool packs', limit: 'See Quantisal\u00AE insert' },
  { specimen: 'Buccal swab, drying tube', usedFor: 'PGx', store: 'Room temp; never refrigerate', transport: 'Ambient, no ice', limit: '14 days' },
];

export const ORDER_TO_RESULT = [
  { title: 'Order', copy: 'Provider orders in StratusDX; requisition and labels print.' },
  { title: 'Collect', copy: 'Staff collect with the listed device, label, and store at temperature.' },
  { title: 'Ship', copy: 'Courier delivers to the HealthSpan360 laboratory.' },
  { title: 'Accession', copy: 'Each specimen is checked for labeling, integrity, and stability.' },
  { title: 'Test', copy: 'Run on the validated platform for its discipline.' },
  { title: 'Report', copy: 'Reviewed, released, and returned in StratusDX.' },
];
