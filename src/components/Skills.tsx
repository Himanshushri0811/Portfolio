import { motion } from 'framer-motion';
import { skillCategories } from '../data/resources';
import { FadeInSection, StaggerContainer, StaggerItem } from '../utils/animations';

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-surface-light2 dark:bg-surface-dark2">
      <div className="container-main">
        <div className="divider mb-20" />

        <div className="mb-16">
          <FadeInSection>
            <p className="section-label mb-5">Technical Skills</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-surface-dark dark:text-surface-light tracking-tight leading-[1.1]">
              The stack I work with.
            </h2>
          </FadeInSection>
        </div>

        <StaggerContainer className="space-y-10">
          {skillCategories.map(category => (
            <StaggerItem key={category.name}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
                {/* Category label */}
                <div className="md:col-span-1 flex items-center gap-3 md:flex-col md:items-start md:gap-2 md:pt-3">
                  <span className="text-xl text-brand-500 dark:text-brand-400 font-mono">{category.icon}</span>
                  <h3 className="font-display font-semibold text-sm text-surface-dark dark:text-surface-light">{category.name}</h3>
                </div>

                {/* Skills */}
                <div className="md:col-span-4">
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, i) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                        whileHover={{ y: -3, scale: 1.03 }}
                        className="px-4 py-2.5 rounded-xl bg-surface-light dark:bg-surface-dark border border-surface-light3 dark:border-surface-dark4 hover:border-brand-500/40 hover:bg-brand-500/5 dark:hover:bg-brand-500/8 transition-all duration-200 cursor-default"
                      >
                        <span className="text-sm font-display font-medium text-surface-dark dark:text-surface-light3">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Divider between categories */}
              <div className="mt-10 h-px bg-surface-light3 dark:bg-surface-dark4" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
