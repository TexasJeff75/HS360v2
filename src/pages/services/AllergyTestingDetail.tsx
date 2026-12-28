import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TestTube2, CheckCircle, ArrowRight, ChevronDown, Shield, Microscope, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import CalendlySection from '../../components/CalendlySection';
import SEO from '../../components/SEO';
import { ALLERGY } from '../../data/labGuide';

const AllergyTestingDetail = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const allergenCategories = ALLERGY.categories;

  const testingFeatures = [
    {
      icon: <Microscope className="h-8 w-8" />,
      title: "Molecular & Extract Analysis",
      description: "Tests both specific allergen molecules and complete extracts for comprehensive profiling"
    },
    {
      icon: <Activity className="h-8 w-8" />,
      title: "IgE Antibody Detection",
      description: "Measures specific IgE antibodies to identify true allergic sensitivities"
    },
    {
      icon: <TestTube2 className="h-8 w-8" />,
      title: "Blood Sample Testing",
      description: "One gold-top SST serum specimen, centrifuged at the clinic"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Validated Platform",
      description: "Run on the MADx MAX 45k platform with a standard CCD inhibition step"
    }
  ];

  const benefits = [
    "300 allergens from one serum specimen",
    "Specific IgE plus total IgE",
    "Allergen extracts and molecular components",
    "CCD marker flags cross-reactivity",
    "Environmental and food allergens in one test",
    "Antihistamines do not affect results",
    "Results grouped by allergen category",
    "Quantitative sIgE from 0.3 to 50 kUA/l"
  ];

  return (
    <>
      <SEO
        title="Allergy Testing - ALEX3 Panel - HealthSpan360"
        description="Comprehensive allergy testing with the ALEX³ panel: specific IgE to 300 allergens plus total IgE including environmental and food allergens using molecular and extract-based IgE antibody detection."
        keywords="allergy testing, ALEX3, allergen panel, IgE testing, food allergies, environmental allergies, molecular diagnostics, comprehensive allergy testing, 300 allergens"
      />
      <div className="pt-20">
        <section className="bg-gradient-dark text-off-white py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-64 h-64 bg-amber-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <h1 className="text-5xl lg:text-6xl font-poppins font-bold mb-6">
                Allergy <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">Testing</span>
              </h1>
              <p className="text-xl lg:text-2xl text-cool-gray font-inter leading-relaxed mb-8">
                ALEX³ Allergy Xplorer: specific IgE to 300 environmental and food allergens, plus total IgE, from one serum specimen
              </p>
              <div className="inline-flex items-center bg-white/10 backdrop-blur px-6 py-3 rounded-full">
                <span className="text-amber-300 font-poppins font-bold text-lg">300 Allergens Tested</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-gray-900 mb-6">
                About <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">ALEX³</span>
              </h2>
              <p className="text-xl text-gray-600 font-inter max-w-3xl mx-auto">
                {ALLERGY.summary} <strong>Ordered as the complete panel only; individual allergens cannot be ordered.</strong>
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testingFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-amber-50 to-yellow-50/20 p-6 rounded-xl hover:shadow-lg transition-shadow"
                >
                  <div className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white p-3 rounded-xl mb-4 w-fit">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-poppins font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 font-inter text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-gray-900 mb-6">
                Allergen <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">Categories</span>
              </h2>
              <p className="text-xl text-gray-600 font-inter max-w-3xl mx-auto">
                Sources and components across 15 categories. A source can appear in more than one category.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allergenCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  <div
                    className={`bg-gradient-to-r ${category.gradient} p-6 cursor-pointer`}
                    onClick={() => setExpandedCategory(expandedCategory === category.title ? null : category.title)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-4xl">{category.icon}</span>
                        <div>
                          <h3 className="text-xl font-poppins font-bold text-white">{category.title}</h3>
                          <p className="text-white/90 font-inter text-sm">Tap to see sources</p>
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedCategory === category.title ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="h-6 w-6 text-white" />
                      </motion.div>
                    </div>
                  </div>
                  <AnimatePresence>
                    {expandedCategory === category.title && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
                          <h4 className="font-poppins font-semibold text-gray-700 mb-3 text-sm">Sources on the array include:</h4>
                          <p className="text-gray-600 font-inter text-sm leading-relaxed">{category.examples}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-r from-amber-500 to-yellow-500 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-poppins font-bold mb-6">
                Clinical Benefits
              </h2>
              <p className="text-xl text-white/90 font-inter max-w-3xl mx-auto">
                What one ALEX³ panel gives the ordering provider
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur p-6 rounded-xl"
                >
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-white flex-shrink-0 mt-1" />
                    <span className="text-white font-inter">{benefit}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-gray-900 mb-6">
                How Results Are <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">Reported</span>
              </h2>
            </motion.div>
            <div className="overflow-x-auto rounded-2xl ring-1 ring-gray-200 shadow-sm">
              <table className="min-w-full text-left text-sm font-inter">
                <thead className="bg-charcoal-500 text-white">
                  <tr>
                    {['Result', 'Units', 'Measuring range', 'Notes'].map((h) => (
                      <th key={h} scope="col" className="px-5 py-3 font-poppins font-semibold text-xs uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {ALLERGY.reporting.map((r) => (
                    <tr key={r.result}>
                      <th scope="row" className="px-5 py-4 align-top">
                        <span className="block font-poppins font-semibold text-gray-900">{r.result}</span>
                        <span className="text-xs text-gray-500">{r.sub}</span>
                      </th>
                      <td className="px-5 py-4 align-top text-gray-700">{r.units}</td>
                      <td className="px-5 py-4 align-top text-gray-700">{r.range}</td>
                      <td className="px-5 py-4 align-top text-gray-700">{r.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Specimen and storage', items: ALLERGY.specimen, border: 'border-amber-500' },
                { title: 'Complete the requisition', items: ALLERGY.requisition, border: 'border-orange-500' },
              ].map((card) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`rounded-2xl border-l-4 ${card.border} bg-amber-50/40 p-6`}
                >
                  <h3 className="text-xl font-poppins font-bold text-gray-900 mb-4">{card.title}</h3>
                  <ul className="space-y-3">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 font-inter text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-gray-900 mb-6">
                Testing <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">Process</span>
              </h2>
              <p className="text-xl text-gray-600 font-inter max-w-3xl mx-auto">
                One serum specimen, from the clinic to the report
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: 1, title: "Collect", description: "Draw a gold SST, let it clot, and centrifuge it at the clinic" },
                { step: 2, title: "Ship", description: "Refrigerate and ship cooled or on ice, with allergy history on the requisition" },
                { step: 3, title: "Test", description: "Specific IgE to 300 allergens and total IgE on the ALEX³ array" },
                { step: 4, title: "Report", description: "Results grouped by allergen category, returned in StratusDX for the ordering provider to interpret" }
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-poppins font-bold mx-auto mb-6">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-poppins font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 font-inter">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50/20 rounded-3xl p-8 md:p-12 border border-amber-200">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-gray-900 mb-6">
                    What Sets ALEX³ Apart?
                  </h2>
                  <div className="space-y-4">
                    {[
                      "Tests both allergen extracts and molecular components",
                      "Identifies primary sensitizations vs. cross-reactivities",
                      "Covers environmental and food allergens in one test",
                      "Runs on the MADx MAX 45k platform",
                      "Gives the ordering provider a full sensitization profile in one report"
                    ].map((point, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700 font-inter text-lg">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full mb-4">
                      <TestTube2 className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-poppins font-bold text-gray-900 mb-2">Ready to Test?</h3>
                    <p className="text-gray-600 font-inter">Schedule a consultation to learn more about ALEX³ testing</p>
                  </div>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white px-8 py-4 rounded-lg font-poppins font-semibold text-lg transition-all transform hover:scale-105"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <CalendlySection />
    </>
  );
};

export default AllergyTestingDetail;
