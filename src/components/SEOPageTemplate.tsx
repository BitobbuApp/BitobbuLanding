import React from 'react';
import { motion } from 'motion/react';
import Navbar from './Navbar';
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';

export interface SEOPageSection {
  title: string;
  description: string | React.ReactNode;
  blocks?: { title: string; description: string | React.ReactNode }[];
}

interface SEOPageTemplateProps {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sections: SEOPageSection[];
  ctaText: string;
  ctaLink: string;
}

export default function SEOPageTemplate({
  h1,
  sections,
  ctaText,
  ctaLink
}: SEOPageTemplateProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111111] font-sans selection:bg-[#D2FC31] selection:text-[#111111] relative overflow-hidden">
      
      {/* Subtle modern gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D2FC31] blur-[150px] opacity-[0.08] rounded-full translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute top-[20%] left-0 w-[500px] h-[500px] bg-[#111111] blur-[150px] opacity-[0.05] rounded-full -translate-x-1/3"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1 pt-32 pb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16"
          >
            {/* H1 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-[#111111] leading-tight">
              {h1}
            </h1>

            {/* Sections */}
            {sections.map((section, idx) => (
              <section key={idx} className="space-y-8">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-[#111111]">
                    {section.title}
                  </h2>
                  <div className="text-lg text-gray-700 font-sans leading-relaxed">
                    {section.description}
                  </div>
                </div>

                {/* Sub-blocks */}
                {section.blocks && section.blocks.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    {section.blocks.map((block, bIdx) => (
                      <div key={bIdx} className="bg-white p-6 rounded-2xl shadow-[0_10px_30px_rgba(1,45,97,0.04)] border border-gray-100 flex flex-col h-full hover:-translate-y-1 transition-all duration-300">
                        <h3 className="text-xl font-display font-bold text-[#111111] mb-3">
                          {block.title}
                        </h3>
                        <div className="text-gray-600 font-sans leading-relaxed">
                          {block.description}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* CTA */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-[#111111] p-10 md:p-16 rounded-3xl text-center space-y-8 relative overflow-hidden mt-16 shadow-2xl"
            >
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D2FC31]/40 via-transparent to-transparent pointer-events-none"></div>
              
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white relative z-10 leading-tight">
                ¿Listo para empezar?
              </h2>
              
              <button 
                onClick={() => navigate(ctaLink)}
                className="relative z-10 w-full sm:w-auto min-w-[200px] h-[54px] flex items-center justify-center bg-[#D2FC31] text-[#111111] text-lg font-bold rounded-full hover:bg-opacity-90 shadow-lg mx-auto"
              >
                {ctaText}
              </button>
            </motion.div>

          </motion.div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
