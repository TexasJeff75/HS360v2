import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ClipboardList,
  Droplet,
  Truck,
  ScanLine,
  FlaskConical,
  FileCheck2,
  Tag,
  Package,
  Phone,
  ArrowRight,
  Thermometer,
  AlertTriangle,
} from 'lucide-react';
import SEO from '../components/SEO';
import { fadeUp } from '../lib/motion';
import { LAB_FACTS, ORDER_TO_RESULT, STABILITY } from '../data/labGuide';

const STEP_ICONS = [ClipboardList, Droplet, Truck, ScanLine, FlaskConical, FileCheck2];

const TUBE_CARDS = [
  {
    name: 'SST \u00B7 Gold top',
    use: 'Serum \u00B7 clinical chemistry, immunoassay, allergy',
    cap: 'bg-amber-400',
    fill: 'from-amber-100 via-amber-200 to-red-700',
    tint: 'bg-amber-50 ring-amber-200',
    steps: [
      'Invert 5 times right after collection.',
      'Clot upright at room temperature for at least 30 minutes.',
      'Centrifuge 10 minutes within 1 hour of clotting; no more than 2 hours from draw to spin.',
      'After spinning, refrigerate at 2\u20138\u00B0C and ship on ice. Never refrigerate an unspun SST.',
    ],
  },
  {
    name: 'EDTA \u00B7 Lavender top',
    use: 'Whole blood \u00B7 CBC, HbA1c, RBC magnesium',
    cap: 'bg-violet-400',
    fill: 'from-red-700 to-red-800',
    tint: 'bg-violet-50 ring-violet-200',
    steps: [
      'Draw after the SST: SST before EDTA, always.',
      'Invert 8 to 10 times right away; do not shake.',
      'Do not centrifuge.',
      'Refrigerate at 2\u20138\u00B0C and send the same day; must arrive within 48 hours.',
    ],
  },
];

const AT_THE_CLINIC = [
  {
    title: 'Swab panels (PCR)',
    steps: [
      'Collect with a sterile swab from the ordered site.',
      'Break the stem at the breakpoint into the transport media tube.',
      'Confirm the swab is inside the tube before capping.',
      'Label with name, DOB, specimen type and source, date and time.',
      'Refrigerate until courier pickup. No cold pack is needed for shipping.',
    ],
    note: 'Exceptions: UTI uses urine in the gray-top boric acid tube; GI uses a FecalSwab\u00AE labeled "GI swab"; Nail / Fungal uses clippings or scrapings in a sealed container.',
  },
  {
    title: 'Urine toxicology',
    steps: [
      'Patient collects a clean-catch midstream sample of at least 30 mL in the BD Vacutainer\u00AE cup.',
      'With gloves on, peel back the cap label and push each tube into the transfer device until filled to the line.',
      'No transfer cup? Use a transfer straw or, as a last resort, a transfer pipette. Never squeeze the cup or use a syringe.',
      'Treat the cup cap and straw as sharps. Refrigerate and ship promptly with cool packs.',
    ],
  },
  {
    title: 'Oral fluid toxicology',
    steps: [
      'Mouth empty of gum, food, and tobacco; if not, rinse with water and wait 10 minutes.',
      'Pad under the tongue, mouth closed, until the indicator turns blue (about 1 mL) or 10 minutes pass.',
      'Place the collector in the transport tube without spilling the buffer; snap the cap shut and apply the seal.',
      'Refrigerate promptly and ship with cool packs.',
    ],
  },
  {
    title: 'PGx buccal swab',
    steps: [
      'Confirm the PGx order and printed label; use a Copan 4N6FLOQSwab\u2122.',
      'With gloves on, remove the swab by the handle. Do not touch the flocked tip.',
      'Swab one inner cheek firmly in a rotating motion for 30 seconds, then the other cheek for 30 seconds.',
      'Seat the swab fully in the active drying tube, cap firmly, and label.',
      'Store and ship at room temperature. Never refrigerate.',
    ],
  },
];

const SpecimenCollection = () => (
  <>
    <SEO
      title="Specimen Collection and Shipping - HealthSpan360"
      description="How to collect, label, store, and ship every specimen to the HealthSpan360 Reference Laboratory: tubes, temperatures, stability limits, and courier pickup."
    />
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-dark text-off-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-10 right-20 w-72 h-72 bg-magenta-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-inter uppercase tracking-[0.2em] text-orange-500 mb-4">For providers and clinical staff</p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl sm:text-5xl font-poppins font-bold mb-5"
            >
              Specimen collection <span className="bg-gradient-primary bg-clip-text text-transparent">and shipping</span>
            </motion.h1>
            <p className="text-lg text-cool-gray font-inter">
              Getting every specimen to the bench inside its stability window. Specimens outside these windows cannot be
              processed and will need a redraw.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/test-menu" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 font-poppins font-semibold text-white hover:opacity-90">
                See the test menu <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="tel:18774647360" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 font-poppins font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">
                <Phone className="h-4 w-4" aria-hidden="true" /> Questions? 1-877-GO-HS360
              </a>
            </div>
          </div>
          {/* Order to result */}
          <ol className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ORDER_TO_RESULT.map((s, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary">
                      <Icon className="h-4 w-4 text-white" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-inter text-cool-gray">Step {i + 1}</span>
                  </div>
                  <p className="mt-3 font-poppins font-semibold">{s.title}</p>
                  <p className="mt-1 text-xs font-inter text-cool-gray">{s.copy}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Tubes */}
        <section>
          <h2 className="font-poppins font-bold text-3xl text-gray-900">Two tubes cover the blood menu</h2>
          <p className="mt-2 font-inter text-gray-600 max-w-3xl">
            Every routine blood test is drawn in a gold SST or a lavender EDTA tube. Blood in any other tube type is not
            validated at HealthSpan360 and will need a redraw.
          </p>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {TUBE_CARDS.map((t) => (
              <motion.div key={t.name} {...fadeUp} className={`flex gap-6 rounded-3xl p-6 sm:p-8 ring-1 ${t.tint}`}>
                <div className="flex-none flex flex-col items-center" aria-hidden="true">
                  <div className={`h-6 w-14 rounded-t-lg ${t.cap}`} />
                  <div className="h-40 w-12 overflow-hidden rounded-b-full border-2 border-gray-300 bg-white">
                    <div className={`mt-6 h-full w-full bg-gradient-to-b ${t.fill}`} />
                  </div>
                </div>
                <div>
                  <h3 className="font-poppins font-bold text-xl text-gray-900">{t.name}</h3>
                  <p className="text-sm font-inter text-gray-500">{t.use}</p>
                  <ul className="mt-4 space-y-2">
                    {t.steps.map((s) => (
                      <li key={s} className="flex gap-2 text-sm font-inter text-gray-700">
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-magenta-500" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stability table */}
        <section>
          <div className="flex items-center gap-3">
            <Thermometer className="h-7 w-7 text-magenta-500" aria-hidden="true" />
            <h2 className="font-poppins font-bold text-3xl text-gray-900">Temperature and stability</h2>
          </div>
          <p className="mt-2 font-inter text-gray-600">Specimens outside these windows cannot be processed.</p>
          <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
            <table className="min-w-full text-left text-sm font-inter">
              <thead className="bg-charcoal-500 text-white">
                <tr>
                  {['Specimen', 'Used for', 'Store at clinic', 'Transport', 'Stability limit'].map((h) => (
                    <th key={h} scope="col" className="px-5 py-3 font-poppins font-semibold text-xs uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {STABILITY.map((r) => {
                  const ambient = r.transport.startsWith('Ambient');
                  return (
                    <tr key={r.specimen} className="hover:bg-gray-50">
                      <th scope="row" className="px-5 py-3 font-poppins font-semibold text-gray-900">{r.specimen}</th>
                      <td className="px-5 py-3 text-gray-700">{r.usedFor}</td>
                      <td className={`px-5 py-3 ${ambient ? 'font-semibold text-orange-700' : 'text-gray-700'}`}>{r.store}</td>
                      <td className="px-5 py-3 text-gray-700">{r.transport}</td>
                      <td className="px-5 py-3 text-gray-700">{r.limit}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex gap-3 rounded-xl border-l-4 border-orange-500 bg-orange-50 px-5 py-4">
            <AlertTriangle className="h-5 w-5 flex-none text-orange-600" aria-hidden="true" />
            <p className="text-sm font-inter text-gray-700">
              <strong>Three temperature rules.</strong> Blood ships on ice and toxicology ships with cool packs. PCR specimens are
              refrigerated until shipping but need no cold pack. PGx swabs are never refrigerated: keep them at room temperature
              and pack them apart from ice.
            </p>
          </div>
        </section>

        {/* At the clinic */}
        <section>
          <h2 className="font-poppins font-bold text-3xl text-gray-900">At the clinic, step by step</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {AT_THE_CLINIC.map((c) => (
              <motion.div key={c.title} {...fadeUp} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                <h3 className="font-poppins font-semibold text-lg text-gray-900">{c.title}</h3>
                <ol className="mt-4 space-y-3">
                  {c.steps.map((s, i) => (
                    <li key={s} className="flex gap-3 text-sm font-inter text-gray-700">
                      <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-primary text-xs font-poppins font-semibold text-white">
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
                {c.note && <p className="mt-4 rounded-lg bg-gray-50 px-4 py-3 text-xs font-inter text-gray-600">{c.note}</p>}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Labeling and packaging */}
        <section className="grid md:grid-cols-2 gap-6">
          <motion.div {...fadeUp} className="rounded-2xl border-l-4 border-magenta-500 bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <div className="flex items-center gap-3">
              <Tag className="h-6 w-6 text-magenta-500" aria-hidden="true" />
              <h3 className="font-poppins font-semibold text-xl text-gray-900">Labeling</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm font-inter text-gray-700 list-disc pl-5">
              <li>Two patient identifiers on every specimen: full name and date of birth.</li>
              <li>Collection date and time.</li>
              <li>Specimen type and source (required for swabs).</li>
              <li>Unlabeled or mislabeled specimens cannot be processed.</li>
            </ul>
          </motion.div>
          <motion.div {...fadeUp} className="rounded-2xl border-l-4 border-orange-500 bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <div className="flex items-center gap-3">
              <Package className="h-6 w-6 text-orange-500" aria-hidden="true" />
              <h3 className="font-poppins font-semibold text-xl text-gray-900">Packaging and pickup</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm font-inter text-gray-700 list-disc pl-5">
              <li>Capped, labeled tubes in a sealed biohazard bag. No needles or sharps.</li>
              <li>Blood on ice and toxicology with cool packs. PCR specimens need no cold pack; PGx swabs stay at room temperature.</li>
              <li>Bags in the insulated shipping bag with the manifest on top, sealed in the labeled carton.</li>
              <li>Requisitions in the outside pocket of the box for your standing courier pickup.</li>
            </ul>
          </motion.div>
        </section>

        {/* Contact */}
        <motion.section {...fadeUp} className="rounded-3xl bg-gradient-primary p-8 sm:p-12 text-white grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="font-poppins font-bold text-2xl sm:text-3xl">Questions about a test or specimen?</h2>
            <p className="mt-2 font-inter text-white/90">Call before you draw or ship if you are unsure of a tube, device, or storage condition.</p>
          </div>
          <div className="font-inter text-sm md:text-right space-y-1">
            <p className="font-poppins font-semibold text-base">HealthSpan360 Reference Laboratory</p>
            <p>{LAB_FACTS.address}</p>
            <p>{LAB_FACTS.phone}</p>
            <p>{LAB_FACTS.email}</p>
            <p>CLIA #{LAB_FACTS.clia}</p>
          </div>
        </motion.section>
      </div>
    </div>
  </>
);

export default SpecimenCollection;
