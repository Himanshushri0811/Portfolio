import { motion } from 'framer-motion';
import { Download, FileText, Lock, Sparkles } from 'lucide-react';
import { resources } from '../data/resources';
import { FadeInSection, StaggerContainer, StaggerItem } from '../utils/animations';

const typeIcons: Record<string, React.ReactNode> = {
  PDF: <FileText size={16} />,
};

const categoryColors: Record<string, string> = {
  Development: 'text-blue-500 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
  AI: 'text-brand-500 dark:text-brand-400 bg-brand-500/10 border-brand-500/20',
  Frontend: 'text-purple-500 dark:text-purple-400 bg-purple-500/10 border-purple-500/20',
};

export default function Resources() {
  return (
    <section id="resources" className="section-padding">
      <div className="container-main">
        <div className="divider mb-20" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <FadeInSection>
              <p className="section-label mb-5">Knowledge Hub</p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-surface-dark dark:text-surface-light tracking-tight leading-[1.1]">
                Resources &{' '}
                <span className="text-gradient">Roadmaps.</span>
              </h2>
            </FadeInSection>
          </div>
          <FadeInSection delay={0.1}>
            <p className="text-sm text-surface-dark5 dark:text-surface-light5 max-w-xs">
              Curated guides and roadmaps from real experience — not just theory.
            </p>
          </FadeInSection>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map((resource) => (
            <StaggerItem key={resource.id}>
              <motion.div
                whileHover={resource.available ? { y: -4 } : {}}
                className={`relative group p-7 rounded-2xl border h-full flex flex-col transition-all duration-300 ${
                  resource.available
                    ? 'bg-surface-light2 dark:bg-surface-dark2 border-surface-light3 dark:border-surface-dark4 hover:border-brand-500/30 hover:shadow-xl hover:shadow-brand-500/5 cursor-pointer'
                    : 'bg-surface-light2 dark:bg-surface-dark2 border-surface-light3 dark:border-surface-dark4 opacity-75'
                }`}
              >
                {/* Coming soon badge */}
                {resource.comingSoon && (
                  <div className="absolute top-5 right-5">
                    <span className="flex items-center gap-1 px-2.5 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-2xs font-mono text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                      <Sparkles size={9} /> Coming Soon
                    </span>
                  </div>
                )}

                {/* Icon + type */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-surface-light dark:bg-surface-dark border border-surface-light3 dark:border-surface-dark4 flex items-center justify-center text-surface-dark5 dark:text-surface-light4">
                    {typeIcons[resource.type] || <FileText size={16} />}
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 text-2xs font-mono uppercase tracking-wider rounded-full border ${categoryColors[resource.category] || 'text-surface-dark5 dark:text-surface-light5 bg-surface-light3 dark:bg-surface-dark4 border-surface-light4 dark:border-surface-dark5'}`}>
                    {resource.category}
                  </span>
                </div>

                <div className="flex-1 mb-6">
                  <h3 className="font-display font-semibold text-lg text-surface-dark dark:text-surface-light mb-3">
                    {resource.title}
                  </h3>
                  <p className="text-sm font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed">
                    {resource.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {resource.tags.map(tag => (
                    <span key={tag} className="text-2xs font-mono text-surface-light5 dark:text-surface-dark5 bg-surface-light3 dark:bg-surface-dark4 px-2 py-0.5 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                {resource.available && resource.downloadUrl ? (
                  <a
                    href={resource.downloadUrl}
                    download
                    className="btn-primary text-xs py-2.5 w-full justify-center"
                  >
                    <Download size={13} />
                    Download Free PDF
                  </a>
                ) : (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-surface-light4 dark:border-surface-dark5 text-surface-light5 dark:text-surface-dark5 text-xs font-mono justify-center">
                    <Lock size={11} />
                    Available soon — check back
                  </div>
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Future resources hint */}
        <FadeInSection delay={0.2}>
          <div className="mt-10 p-6 rounded-2xl border border-dashed border-surface-light4 dark:border-surface-dark5 text-center">
            <p className="text-sm font-body text-surface-dark5 dark:text-surface-light5">
              More resources coming — JavaScript, Full Stack, AI Engineering, and Interview Prep guides.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
