import { motion } from 'framer-motion';
import { Download, FileText, Eye, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { FadeInSection } from '../utils/animations';

export default function Resume() {
  return (
    <section id="resume" className="section-padding bg-surface-light2 dark:bg-surface-dark2">
      <div className="container-main">
        <div className="divider mb-20" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — intro */}
          <div>
            <FadeInSection>
              <p className="section-label mb-5">Resume</p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-surface-dark dark:text-surface-light tracking-tight leading-[1.1] mb-6">
                See my full{' '}
                <span className="text-gradient">background.</span>
              </h2>
              <p className="text-base font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed mb-8">
                My resume covers my technical skills, project portfolio, and educational background. 
                I'm actively building real-world products and looking for opportunities to contribute 
                to ambitious teams working on meaningful software.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={profile.resume}
                  download
                  className="btn-primary"
                >
                  <Download size={15} />
                  Download Resume
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Eye size={15} />
                  View Online
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <p className="text-xs font-mono text-surface-light5 dark:text-surface-dark5 mt-4">
                {/* TODO: Update when resume PDF is placed at /public/resume.pdf */}
                PDF format · Last updated: 2026
              </p>
            </FadeInSection>
          </div>

          {/* Right — document preview */}
          <FadeInSection delay={0.15}>
            <motion.div
              whileHover={{ y: -4 }}
              className="relative"
            >
              {/* Shadow layers for depth */}
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-surface-light3 dark:border-surface-dark4 bg-surface-light dark:bg-surface-dark" />
              <div className="absolute -bottom-1.5 -right-1.5 w-full h-full rounded-2xl border border-surface-light3 dark:border-surface-dark4 bg-surface-light2 dark:bg-surface-dark2" />

              {/* Main card */}
              <div className="relative rounded-2xl border border-surface-light3 dark:border-surface-dark4 bg-surface-light dark:bg-surface-dark overflow-hidden shadow-xl">
                {/* Header bar */}
                <div className="flex items-center gap-2 px-5 py-3.5 border-b border-surface-light3 dark:border-surface-dark4 bg-surface-light2 dark:bg-surface-dark2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-400/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                  </div>
                  <span className="text-xs font-mono text-surface-light5 dark:text-surface-dark5 mx-auto">resume.pdf</span>
                </div>

                {/* Preview content */}
                <div className="p-8 min-h-[320px] flex flex-col">
                  <div className="mb-6">
                    <div className="h-6 w-48 bg-surface-light2 dark:bg-surface-dark2 rounded-md mb-2" />
                    <div className="h-3 w-32 bg-brand-500/20 rounded-md" />
                  </div>

                  {/* Fake content lines */}
                  {[0.9, 0.7, 0.8, 0.6, 0.75, 0.5, 0.65, 0.8].map((w, i) => (
                    <div
                      key={i}
                      className="h-2.5 rounded-full bg-surface-light2 dark:bg-surface-dark2 mb-2"
                      style={{ width: `${w * 100}%` }}
                    />
                  ))}

                  <div className="mt-4 mb-2">
                    <div className="h-3.5 w-24 bg-brand-500/20 rounded-md mb-3" />
                    {[0.8, 0.6, 0.7].map((w, i) => (
                      <div
                        key={i}
                        className="h-2.5 rounded-full bg-surface-light2 dark:bg-surface-dark2 mb-2"
                        style={{ width: `${w * 100}%` }}
                      />
                    ))}
                  </div>

                  {/* Overlay CTA */}
                  <div className="absolute inset-0 flex items-center justify-center bg-surface-light/50 dark:bg-surface-dark/50 backdrop-blur-[2px] opacity-0 hover:opacity-100 transition-opacity duration-200">
                    <a
                      href={profile.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary shadow-2xl"
                    >
                      <FileText size={15} />
                      Open Resume
                    </a>
                  </div>
                </div>
              </div>

              {/* TODO note */}
              <div className="mt-5 flex items-center gap-2 text-xs font-mono text-surface-light5 dark:text-surface-dark5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500/50 flex-shrink-0" />
                Place your resume at <code className="bg-surface-light2 dark:bg-surface-dark2 px-1.5 py-0.5 rounded">public/resume.pdf</code> to enable downloads
              </div>
            </motion.div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
