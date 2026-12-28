import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Microscope,
  FlaskConical,
  TestTube2,
  Target,
  Layers,
  Gauge,
  Snowflake,
  ShieldCheck,
  CheckCircle,
  ClipboardList,
} from 'lucide-react';
import CalendlySection from '../../components/CalendlySection';
import SEO from '../../components/SEO';
import { fadeUp } from '../../lib/motion';
import {
  AMR_GENES,
  CLINICAL_SECTIONS,
  LAB_FACTS,
  LAB_FIRST,
  LAB_STATS,
  ORDER_TO_RESULT,
  PCR_FEATURES,
  PCR_PANELS,
  REPORT_KEY,
  TOX_CLASSES,
  TOXICOLOGY,
} from '../../data/labGuide';

const PCR_ICONS = [Target, Layers, Gauge, Snowflake];

const SectionTitle = ({ eyebrow, title, accent, copy, light }: { eyebrow: string; title: string; accent: string; copy?: string; light?: boolean }) => (
  <motion.div {...fadeUp} className="text-center mb-14 max-w-3xl mx-auto">
    <p className={`text-sm font-inter uppercase tracking-[0.2em] mb-3 ${light ? 'text-orange-500' : 'text-magenta-600'}`}>{eyebrow}</p>
    <h2 className={`text-4xl lg:text-5xl font-poppins font-bold mb-5 ${light ? 'text-white' : 'text-gray-900'}`}>
      {title} <span className="bg-gradient-primary bg-clip-text text-transparent">{accent}</span>
    </h2>
    {copy && <p className={`text-lg font-inter ${light ? 'text-cool-gray' : 'text-gray-600'}`}>{copy}</p>}
  </motion.div>
);

const Marker = ({ n }: { n: number }) => (
  <span className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-magenta-500 text-[10px] font-poppins font-bold text-white">{n}</span>
);

const ClinicalLabServicesDetail = () => (
  <>
    <SEO
      title="Clinical Lab Services - HealthSpan360 Reference Laboratory"
      description="Clinical chemistry, molecular PCR, toxicology, allergy, and pharmacogenomic testing in one CLIA-certified laboratory in Cypress, Texas. Orders and results through StratusDX."
    />
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-dark text-off-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-20 left-10 w-64 h-64 bg-magenta-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-inter uppercase tracking-[0.2em] text-orange-500 mb-4">
            HealthSpan360 Reference Laboratory
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl lg:text-6xl font-poppins font-bold mb-6"
          >
            Clinical Lab <span className="bg-gradient-primary bg-clip-text text-transparent">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-xl lg:text-2xl text-cool-gray font-inter leading-relaxed max-w-4xl mx-auto"
          >
            Clinical, molecular, toxicology, allergy, and pharmacogenomic testing in one laboratory. Order in StratusDX,
            and get results back in StratusDX.
          </motion.p>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {LAB_STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.06 }}
                className="rounded-2xl bg-white/5 ring-1 ring-white/10 px-3 py-5"
              >
                <p className="font-poppins font-bold text-2xl sm:text-3xl bg-gradient-primary bg-clip-text text-transparent">{s.value}</p>
                <p className="mt-1 text-xs sm:text-sm font-inter text-cool-gray">{s.label}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/test-menu" className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-primary px-7 py-4 font-poppins font-semibold text-white hover:opacity-90">
              Browse the test menu <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link to="/providers/specimen-collection" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 px-7 py-4 font-poppins font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">
              Specimen collection guide
            </Link>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="How we work" title="Lab" accent="first" copy="Every specimen is checked at the door and run on the validated platform for its discipline." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LAB_FIRST.map((item, i) => (
              <motion.div key={item.title} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.08 }} className="rounded-2xl bg-gradient-to-br from-gray-50 to-orange-50/30 p-7">
                <CheckCircle className="h-8 w-8 text-magenta-500 mb-4" aria-hidden="true" />
                <h3 className="font-poppins font-semibold text-lg text-gray-900 mb-2">{item.title}</h3>
                <p className="font-inter text-sm text-gray-600">{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical and core lab */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Clinical and core lab"
            title="40+ tests,"
            accent="two tubes"
            copy="Blood chemistry, hormones, and blood counts from a gold SST and a lavender EDTA tube. Order single tests or bundled panels."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLINICAL_SECTIONS.map((s, i) => (
              <motion.div key={s.id} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.05 }}>
                <Link
                  to={`/test-menu#${s.id}`}
                  className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:-translate-y-1 hover:shadow-lg hover:ring-magenta-500/40"
                >
                  <span className="font-poppins font-bold text-3xl bg-gradient-primary bg-clip-text text-transparent">{s.number}</span>
                  <h3 className="mt-2 font-poppins font-semibold text-lg text-gray-900">{s.title}</h3>
                  <p className="mt-1 flex-1 text-sm font-inter text-gray-600">{s.summary}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-sm font-poppins font-medium text-magenta-600">
                    {s.tests.length} tests <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </p>
                </Link>
              </motion.div>
            ))}
            <motion.div {...fadeUp}>
              <Link to="/test-menu#panels" className="flex h-full flex-col justify-between rounded-2xl bg-gradient-primary p-6 text-white shadow-sm hover:opacity-95">
                <TestTube2 className="h-8 w-8" aria-hidden="true" />
                <div>
                  <h3 className="mt-4 font-poppins font-semibold text-lg">13 bundled panels</h3>
                  <p className="mt-1 text-sm font-inter text-white/90">Lipid, wellness, thyroid, hormone, diabetes, and more.</p>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Molecular PCR */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Molecular diagnostics" title="8 PCR" accent="panels" copy="Multiplex real-time PCR for infectious-disease targets." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {PCR_FEATURES.map((f, i) => {
              const Icon = PCR_ICONS[i];
              return (
                <motion.div key={f.title} {...fadeUp} className="rounded-2xl bg-magenta-500/5 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-primary">
                    <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-poppins font-semibold text-gray-900">{f.title}</h3>
                  <p className="mt-1 text-sm font-inter text-gray-600">{f.copy}</p>
                </motion.div>
              );
            })}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PCR_PANELS.map((p, i) => (
              <motion.div key={p.code} {...fadeUp} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
                <div className={`flex items-end justify-between px-5 py-4 text-white ${i % 2 === 0 ? 'bg-gradient-primary' : 'bg-charcoal-500'}`}>
                  <span className="font-poppins font-bold text-xl">{p.code}</span>
                  <span className="text-right">
                    <span className="block font-poppins font-bold text-3xl leading-none">{p.targets}</span>
                    <span className="text-[10px] font-inter uppercase tracking-widest">targets</span>
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-poppins font-semibold text-gray-900">{p.name}</p>
                  <p className="mt-1 text-sm font-inter text-gray-600">{p.specimen}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp} className="mt-8 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-6 sm:p-8">
            <h3 className="font-poppins font-semibold text-xl text-magenta-700">Antimicrobial resistance markers</h3>
            <p className="mt-2 font-inter text-gray-700">
              Resistance genes are not ordered on their own. They run with the source-site panel on the same specimen, and each
              panel carries the resistance targets that apply to it.
            </p>
            <div className="mt-5 grid md:grid-cols-3 gap-6 text-sm font-inter">
              <div className="md:col-span-2">
                <p className="font-poppins font-semibold text-gray-900">UTI and Wound panels · 11 genes</p>
                <p className="mt-1 text-gray-700">{AMR_GENES.utiWound}</p>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="font-poppins font-semibold text-gray-900">Respiratory Pathogen Panel · 1 gene</p>
                  <p className="mt-1 text-gray-700">{AMR_GENES.respiratory}</p>
                </div>
                <div>
                  <p className="font-poppins font-semibold text-gray-900">STI, VAG, HPV, GI, Nail / Fungal</p>
                  <p className="mt-1 text-gray-700">No resistance targets</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Toxicology */}
      <section className="py-24 bg-gradient-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle light eyebrow="Toxicology by LC-MS/MS" title="Urine and oral fluid" accent="drug testing" copy="Each analyte is reported as Detected or Not Detected against its cutoff, with quantitative values for detected analytes." />
          <div className="grid lg:grid-cols-2 gap-6">
            {TOXICOLOGY.map((t, i) => {
              const classes = i === 0 ? TOX_CLASSES.urine : TOX_CLASSES.oral;
              return (
                <motion.div key={t.name} {...fadeUp} className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${i === 0 ? 'bg-gradient-primary' : 'bg-white/10'}`}>
                        <FlaskConical className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="font-poppins font-semibold text-2xl">{t.name}</h3>
                    </div>
                    <p className="text-right">
                      <span className="block font-poppins font-bold text-5xl bg-gradient-primary bg-clip-text text-transparent">{t.analytes}</span>
                      <span className="text-xs font-inter uppercase tracking-widest text-cool-gray">analytes</span>
                    </p>
                  </div>
                  <p className="mt-5 text-sm font-inter text-cool-gray">{t.method} {t.specimen}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {classes.map((c) => (
                      <li key={c} className="rounded-full bg-white/10 px-3 py-1 text-xs font-inter">{c}</li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
          <motion.div {...fadeUp} className="mt-8 flex flex-col md:flex-row gap-4 items-start md:items-center rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <ClipboardList className="h-8 w-8 flex-none text-orange-500" aria-hidden="true" />
            <p className="font-inter text-off-white">
              <strong className="font-poppins">List current medications on the requisition.</strong> The report marks each
              detected or expected drug as <strong>Consistent</strong> or <strong>Inconsistent</strong> with that list.
            </p>
            <Link to="/test-menu#specialty" className="md:ml-auto flex-none inline-flex items-center gap-1 font-poppins font-medium text-orange-500 hover:text-orange-600">
              Toxicology on the test menu <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Also in the lab */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Also in the lab" title="Allergy and" accent="pharmacogenomics" />
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { value: '300', unit: 'allergens', title: 'ALEX³ Allergy Xplorer', copy: 'Specific IgE to 300 allergens plus total IgE from one serum specimen.', to: '/services/allergy-testing' },
              { value: '35', unit: 'genes', title: 'Comprehensive PGx panel', copy: 'One buccal swab, ordered once. Results across 14 drug categories.', to: '/services/genetic-testing' },
            ].map((c) => (
              <motion.div key={c.title} {...fadeUp}>
                <Link to={c.to} className="group flex items-center gap-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200 hover:shadow-lg">
                  <p className="text-center">
                    <span className="block font-poppins font-bold text-5xl bg-gradient-primary bg-clip-text text-transparent">{c.value}</span>
                    <span className="text-xs font-inter uppercase tracking-widest text-gray-500">{c.unit}</span>
                  </p>
                  <div className="flex-1">
                    <h3 className="font-poppins font-semibold text-xl text-gray-900">{c.title}</h3>
                    <p className="mt-1 font-inter text-gray-600">{c.copy}</p>
                  </div>
                  <ArrowRight className="h-6 w-6 text-magenta-500 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Order to result */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="From order to result" title="Six steps," accent="one system" copy="Orders and results both live in StratusDX." />
          <ol className="grid sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ORDER_TO_RESULT.map((s, i) => (
              <motion.li key={s.title} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.06 }} className="relative rounded-2xl bg-gradient-to-br from-gray-50 to-magenta-500/5 p-5 text-center">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary font-poppins font-bold text-white">{i + 1}</span>
                <p className="mt-3 font-poppins font-semibold text-gray-900">{s.title}</p>
                <p className="mt-1 text-xs font-inter text-gray-600">{s.copy}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reading the report */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Reading the report" title="Every result," accent="in context" copy="Each final report carries the patient, provider, and practice details, the collection and receipt times, and each ordered test grouped under its panel." />
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <motion.div {...fadeUp} className="lg:col-span-3 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-200 overflow-x-auto">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-gray-200 pb-3">
                <div>
                  <p className="font-poppins font-bold text-gray-900">Final Report</p>
                  <p className="text-xs font-inter text-gray-500">HealthSpan360 · {LAB_FACTS.address}</p>
                </div>
                <p className="flex items-center gap-2 text-xs font-inter text-gray-500">Accession · Collected · Received <Marker n={1} /></p>
              </div>
              <table className="mt-3 w-full min-w-[520px] text-left text-sm font-inter">
                <thead className="text-xs text-gray-500">
                  <tr>{['Test Name', 'Result', 'Units', 'Flag', 'Reference Range'].map((h) => <th key={h} className="py-2 font-poppins font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  <tr><td colSpan={5} className="pt-2 font-poppins font-semibold text-gray-900"><span className="inline-flex items-center gap-2">Standard Lipid Panel <Marker n={2} /></span></td></tr>
                  <tr><td colSpan={5} className="pb-1 text-xs italic text-gray-500"><span className="inline-flex items-center gap-2">Sample Type: Serum, SST <Marker n={3} /></span></td></tr>
                  <tr>
                    <td className="py-1">Triglycerides</td><td>165</td><td>mg/dL</td>
                    <td><span className="inline-flex items-center gap-2 font-semibold text-orange-600">High <Marker n={5} /></span></td>
                    <td><span className="inline-flex items-center gap-2">10 – 149 <Marker n={4} /></span></td>
                  </tr>
                  <tr><td colSpan={5} className="pb-2 text-xs italic text-gray-500"><span className="inline-flex items-center gap-2">(150–199 mg/dL) Borderline High · (200–499 mg/dL) High · (≥500 mg/dL) Very High <Marker n={6} /></span></td></tr>
                  <tr>
                    <td className="py-1">TG/HDL Ratio</td><td>2.80</td><td><span className="inline-flex items-center gap-2">Calc <Marker n={7} /></span></td><td /><td>&lt;2.0</td>
                  </tr>
                  <tr><td colSpan={5} className="pt-3 font-poppins font-semibold text-gray-900">Comprehensive Metabolic Panel, CMP</td></tr>
                  <tr>
                    <td className="py-1">Potassium</td><td>6.9</td><td>mmol/L</td>
                    <td><span className="inline-flex items-center gap-2 font-bold text-red-600">Critical high <Marker n={8} /></span></td><td>3.5 – 5.1</td>
                  </tr>
                  <tr><td colSpan={5} className="pb-2 text-xs italic text-gray-500">Critical reported to the clinic contact by phone; date, time, and recipient documented on the report.</td></tr>
                </tbody>
              </table>
              <p className="mt-2 flex items-center gap-2 border-t border-gray-200 pt-3 text-xs font-inter text-gray-500">CLIA {LAB_FACTS.clia} · Medical Director · Page x of y <Marker n={9} /></p>
              <p className="mt-3 text-right text-[11px] italic font-inter text-gray-400">Illustrative values only; not patient data.</p>
            </motion.div>
            <ol className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {REPORT_KEY.map((k) => (
                <li key={k.n} className="flex gap-3">
                  <Marker n={k.n} />
                  <p className="text-sm font-inter text-gray-700"><strong className="font-poppins text-gray-900">{k.title}.</strong> {k.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="rounded-3xl bg-gradient-primary p-10 sm:p-14 text-white text-center">
            <ShieldCheck className="mx-auto h-12 w-12" aria-hidden="true" />
            <h2 className="mt-4 text-3xl lg:text-4xl font-poppins font-bold">Partner with our lab</h2>
            <p className="mt-3 text-lg font-inter text-white/90">CLIA #{LAB_FACTS.clia} · Cypress, Texas · {LAB_FACTS.phone}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/providers" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-4 font-poppins font-semibold text-magenta-600 hover:bg-off-white">
                Become a provider <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link to="/test-menu" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/15 px-7 py-4 font-poppins font-semibold text-white ring-1 ring-white/40 hover:bg-white/25">
                <Microscope className="h-5 w-5" aria-hidden="true" /> See the test menu
              </Link>
            </div>
          </motion.div>
          <p className="mt-6 text-center text-xs font-inter text-gray-500">
            This page describes the laboratory&apos;s test offerings and specimen requirements. It does not provide medical
            advice. Test selection and the interpretation of results are the responsibility of the ordering provider.
          </p>
        </div>
      </section>
    </div>
    <CalendlySection />
  </>
);

export default ClinicalLabServicesDetail;
