import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Clock, FlaskConical, Microscope, Pill, Dna, Sparkles, ArrowRight, X, Info } from 'lucide-react';
import SEO from '../components/SEO';
import { fadeUp } from '../lib/motion';
import {
  CLINICAL_SECTIONS,
  LAB_STATS,
  PANELS,
  PCR_PANELS,
  TOXICOLOGY,
  TUBES,
  type LabTest,
  type Tube,
} from '../data/labGuide';

type TubeFilter = 'all' | Tube;

const TubeChip = ({ tube }: { tube: Tube }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-inter font-medium ring-1 ${TUBES[tube].chip}`}>
    <span className={`h-2 w-2 rounded-full ${TUBES[tube].dot}`} aria-hidden="true" />
    {TUBES[tube].label}
  </span>
);

const FastTag = () => (
  <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-inter font-semibold text-orange-700 ring-1 ring-orange-200">
    <Clock className="h-3 w-3" aria-hidden="true" />
    8-hour fast
  </span>
);

const matches = (q: string, ...fields: (string | undefined)[]) =>
  !q || fields.some((f) => f && f.toLowerCase().includes(q));

const TestMenu = () => {
  const [query, setQuery] = useState('');
  const [tube, setTube] = useState<TubeFilter>('all');
  const [fastingOnly, setFastingOnly] = useState(false);
  const q = query.trim().toLowerCase();

  const keep = (t: LabTest) =>
    matches(q, t.name, t.alias, t.measures, t.notes) &&
    (tube === 'all' || t.tube === tube) &&
    (!fastingOnly || t.fasting);

  const sections = useMemo(
    () => CLINICAL_SECTIONS.map((s) => ({ ...s, shown: s.tests.filter(keep) })).filter((s) => s.shown.length > 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, tube, fastingOnly],
  );

  const panels = PANELS.filter(
    (p) => matches(q, p.name, p.components) && (tube === 'all' || p.tubes.includes(tube)) && (!fastingOnly || p.fasting),
  );

  const shownCount = sections.reduce((n, s) => n + s.shown.length, 0);
  const filtering = q !== '' || tube !== 'all' || fastingOnly;

  return (
    <>
      <SEO
        title="Test Menu - HealthSpan360 Reference Laboratory"
        description="Every test HealthSpan360 performs: clinical chemistry, molecular PCR, toxicology, allergy and pharmacogenomics, with the specimen and tube each one needs."
      />
      <div className="pt-20">
        {/* Hero */}
        <section className="bg-gradient-dark text-off-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="absolute top-10 left-10 w-64 h-64 bg-magenta-500 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-inter uppercase tracking-[0.2em] text-orange-500 mb-4">
              Reference Laboratory
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-poppins font-bold mb-5"
            >
              The <span className="bg-gradient-primary bg-clip-text text-transparent">Test Menu</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-lg sm:text-xl text-cool-gray font-inter max-w-3xl mx-auto"
            >
              Clinical, molecular, toxicology, allergy, and pharmacogenomic testing in one laboratory. See what each test
              measures and which specimen to send.
            </motion.p>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {LAB_STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  className="rounded-2xl bg-white/5 ring-1 ring-white/10 px-3 py-5"
                >
                  <p className="font-poppins font-bold text-2xl sm:text-3xl bg-gradient-primary bg-clip-text text-transparent">{s.value}</p>
                  <p className="mt-1 text-xs sm:text-sm font-inter text-cool-gray">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Filter bar */}
        <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row gap-3 lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search tests</span>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tests (ferritin, TSH, insulin...)"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 font-inter text-gray-900 focus:border-magenta-500 focus:outline-none focus:ring-2 focus:ring-magenta-500/30"
              />
            </label>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by tube">
              {(['all', 'SST', 'EDTA'] as TubeFilter[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTube(t)}
                  aria-pressed={tube === t}
                  className={`rounded-full px-4 py-2 text-sm font-poppins font-medium transition-colors ${
                    tube === t ? 'bg-charcoal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {t === 'all' ? 'All tubes' : TUBES[t].label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setFastingOnly((v) => !v)}
                aria-pressed={fastingOnly}
                className={`rounded-full px-4 py-2 text-sm font-poppins font-medium transition-colors ${
                  fastingOnly ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Fasting only
              </button>
              {filtering && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setTube('all');
                    setFastingOnly(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-inter text-magenta-600 hover:bg-magenta-500/10"
                >
                  <X className="h-4 w-4" aria-hidden="true" /> Clear
                </button>
              )}
            </div>
          </div>
          {!filtering && (
            <nav aria-label="Jump to section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-3 flex gap-2 overflow-x-auto">
              {[...CLINICAL_SECTIONS.map((s) => ({ id: s.id, label: s.title })), { id: 'panels', label: 'Bundled panels' }, { id: 'specialty', label: 'PCR, toxicology, allergy, PGx' }].map((l) => (
                <a key={l.id} href={`#${l.id}`} className="whitespace-nowrap rounded-full border border-gray-200 px-3 py-1.5 text-xs font-inter text-gray-600 hover:border-magenta-500 hover:text-magenta-600">
                  {l.label}
                </a>
              ))}
            </nav>
          )}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
          {/* Before the draw */}
          {!filtering && (
            <motion.div {...fadeUp} className="flex gap-4 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-6">
              <Info className="h-6 w-6 flex-none text-orange-600" aria-hidden="true" />
              <div>
                <h2 className="font-poppins font-semibold text-gray-900">Before the draw</h2>
                <p className="mt-1 font-inter text-gray-700">
                  Ask patients to fast for <strong>8 hours, water only</strong>, before blood is drawn for a lipid panel, glucose,
                  insulin, or any panel that includes them. Confirm fasting status and record the collection time on the
                  requisition. Every routine blood test is drawn in a gold SST or a lavender EDTA tube, so one venipuncture
                  usually covers the whole order.
                </p>
              </div>
            </motion.div>
          )}

          {filtering && (
            <p className="font-inter text-gray-600" aria-live="polite">
              {shownCount} {shownCount === 1 ? 'test' : 'tests'} and {panels.length} {panels.length === 1 ? 'panel' : 'panels'} match.
            </p>
          )}

          {/* Clinical sections */}
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-48">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-poppins font-bold text-3xl bg-gradient-primary bg-clip-text text-transparent">{s.number}</span>
                <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-gray-900">{s.title}</h2>
              </div>
              <p className="font-inter text-gray-500 mb-6">{s.summary}</p>
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
                <div className="hidden md:grid grid-cols-12 gap-4 bg-charcoal-500 px-6 py-3 text-xs font-poppins font-semibold uppercase tracking-wider text-white">
                  <span className="col-span-3">Test</span>
                  <span className="col-span-4">What it measures</span>
                  <span className="col-span-2">Specimen</span>
                  <span className="col-span-3">Lab notes</span>
                </div>
                <ul className="divide-y divide-gray-100">
                  {s.shown.map((t) => (
                    <li key={t.name + (t.alias ?? '')} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 hover:bg-gray-50">
                      <div className="md:col-span-3">
                        <p className="font-poppins font-semibold text-gray-900">{t.name}</p>
                        {t.alias && <p className="text-xs font-inter text-gray-500">{t.alias}</p>}
                      </div>
                      <p className="md:col-span-4 text-sm font-inter text-gray-700">{t.measures}</p>
                      <div className="md:col-span-2 flex flex-wrap gap-2 items-start">
                        <TubeChip tube={t.tube} />
                        {t.fasting && <FastTag />}
                      </div>
                      <p className="md:col-span-3 text-sm font-inter text-gray-600">{t.notes}</p>
                    </li>
                  ))}
                </ul>
              </div>
              {s.callout && !filtering && (
                <div className="mt-4 rounded-xl border-l-4 border-magenta-500 bg-magenta-500/5 px-5 py-4">
                  <p className="font-poppins font-semibold text-magenta-700">{s.callout.title}</p>
                  <p className="text-sm font-inter text-gray-700">{s.callout.body}</p>
                </div>
              )}
            </section>
          ))}

          {/* Panels */}
          {panels.length > 0 && (
            <section id="panels" className="scroll-mt-48">
              <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-gray-900">Bundled panels</h2>
              <p className="font-inter text-gray-500 mb-6">Ordered as a unit in StratusDX. Any test above can also be ordered on its own.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {panels.map((p) => (
                  <motion.div key={p.name} {...fadeUp} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                    <h3 className="font-poppins font-semibold text-lg text-gray-900">{p.name}</h3>
                    <p className="mt-2 flex-1 text-sm font-inter text-gray-600">{p.components}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tubes.map((t) => (
                        <TubeChip key={t} tube={t} />
                      ))}
                      {p.fasting && <FastTag />}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {sections.length === 0 && panels.length === 0 && (
            <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-gray-200">
              <p className="font-poppins font-semibold text-gray-900">No tests match that search.</p>
              <p className="mt-1 font-inter text-gray-600">Try another name, or call 1-877-GO-HS360 and we will help.</p>
            </div>
          )}

          {/* Specialty */}
          {!filtering && (
            <section id="specialty" className="scroll-mt-48 space-y-10">
              <div>
                <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-gray-900">Specialty testing</h2>
                <p className="font-inter text-gray-500">Molecular PCR, toxicology, allergy, and pharmacogenomics.</p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Microscope className="h-6 w-6 text-magenta-500" aria-hidden="true" />
                  <h3 className="font-poppins font-semibold text-xl text-gray-900">Molecular PCR panels</h3>
                </div>
                <p className="font-inter text-gray-600 mb-5 max-w-3xl">
                  Multiplex real-time PCR finds the DNA or RNA of each organism, whether or not it would grow in culture. Each
                  target reports as Detected (High, Medium, or Low) or Not Detected. Specimens are stable 7 days refrigerated.
                </p>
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
                        {p.resistance && <p className="mt-2 text-xs font-inter font-medium text-magenta-600">Includes {p.resistance}</p>}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-4">
                {TOXICOLOGY.map((t, i) => (
                  <motion.div key={t.name} {...fadeUp} className={`rounded-2xl p-7 text-white ${i === 0 ? 'bg-gradient-primary' : 'bg-gradient-dark'}`}>
                    <div className="flex items-center gap-3">
                      <FlaskConical className="h-6 w-6" aria-hidden="true" />
                      <h3 className="font-poppins font-semibold text-xl">{t.name}</h3>
                    </div>
                    <p className="mt-4 font-poppins font-bold text-5xl">
                      {t.analytes} <span className="text-sm font-inter font-normal uppercase tracking-widest">analytes</span>
                    </p>
                    <p className="mt-3 text-sm font-inter text-white/90">{t.method} {t.specimen}</p>
                  </motion.div>
                ))}
              </div>
              <p className="-mt-6 text-sm font-inter text-gray-600">
                List current medications on the requisition: the report marks each detected or expected drug as Consistent or
                Inconsistent with that list.
              </p>

              <div className="grid lg:grid-cols-2 gap-4">
                <motion.div {...fadeUp} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-6 w-6 text-orange-500" aria-hidden="true" />
                    <h3 className="font-poppins font-semibold text-xl text-gray-900">ALEX³ Allergy Xplorer</h3>
                  </div>
                  <p className="mt-3 font-poppins font-bold text-4xl bg-gradient-primary bg-clip-text text-transparent">300 allergens</p>
                  <p className="mt-2 text-sm font-inter text-gray-600">
                    Specific IgE to 300 allergens plus total IgE from one gold-top serum specimen. Ordered as the complete panel
                    only. Antihistamines do not affect results.
                  </p>
                  <Link to="/services/allergy-testing" className="mt-4 inline-flex items-center gap-1 font-poppins font-medium text-magenta-600 hover:text-magenta-700">
                    Allergy testing details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.div>
                <motion.div {...fadeUp} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
                  <div className="flex items-center gap-3">
                    <Dna className="h-6 w-6 text-magenta-500" aria-hidden="true" />
                    <h3 className="font-poppins font-semibold text-xl text-gray-900">Comprehensive PGx panel</h3>
                  </div>
                  <p className="mt-3 font-poppins font-bold text-4xl bg-gradient-primary bg-clip-text text-transparent">35 genes</p>
                  <p className="mt-2 text-sm font-inter text-gray-600">
                    One buccal swab, kept at room temperature, never refrigerated. Results follow CPIC, DPWG, FDA, and PharmGKB
                    guidance across 14 drug categories. Genotype does not change, so the test is ordered once.
                  </p>
                  <Link to="/services/genetic-testing" className="mt-4 inline-flex items-center gap-1 font-poppins font-medium text-magenta-600 hover:text-magenta-700">
                    Genetic testing details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              </div>
            </section>
          )}

          {/* CTA */}
          <motion.section {...fadeUp} className="rounded-3xl bg-gradient-dark p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-orange-500">
                <Pill className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-inter uppercase tracking-widest">Getting it right at the clinic</span>
              </div>
              <h2 className="mt-2 font-poppins font-bold text-2xl sm:text-3xl">Collect, store and ship every specimen correctly</h2>
              <p className="mt-2 font-inter text-cool-gray">Tube handling, temperature and stability limits, labeling, and courier pickup on one page.</p>
            </div>
            <Link to="/providers/specimen-collection" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-6 py-4 font-poppins font-semibold text-white shadow-lg hover:opacity-90">
              Specimen collection guide <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </motion.section>

          <p className="text-xs font-inter text-gray-500 text-center">
            This menu describes the laboratory's test offerings and specimen requirements. It does not provide medical advice.
            Test selection and the interpretation of results are the responsibility of the ordering provider.
          </p>
        </div>
      </div>
    </>
  );
};

export default TestMenu;
