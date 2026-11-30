import { motion } from 'framer-motion';
import { Zap, Layers, Target } from 'lucide-react';
import { profile } from '../data/profile';
import { FadeInSection, StaggerContainer, StaggerItem } from '../utils/animations';

const pillars = [
  {
    icon: Zap,
    title: 'AI-First Thinking',
    desc: 'I approach every problem asking how intelligence can make the solution smarter, faster, and more impactful.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Execution',
    desc: 'From database schema to polished UI — I own the full product lifecycle and care about every layer.',
  },
  {
    icon: Target,
    title: 'Practical Outcomes',
    desc: 'I build things that work in the real world, not just demos. Reliability and usability are non-negotiable.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-main">
        <div className="divider mb-20" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left column — label + headline */}
          <div className="lg:col-span-4">
            <FadeInSection>
              <p className="section-label mb-5">About</p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-surface-dark dark:text-surface-light leading-[1.1] tracking-tight mb-6">
                Building software that
                <span className="text-gradient"> matters.</span>
              </h2>
            </FadeInSection>

            {/* Stats */}
            <FadeInSection delay={0.1}>
              <div className="grid grid-cols-2 gap-4 mt-10">
                {[
                  { number: '10+', label: 'Projects Built' },
                  { number: '4+', label: 'AI Products' },
                  { number: '5+', label: 'SaaS Platforms' },
                  { number: '∞', label: 'Ideas in Queue' },
                ].map(stat => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-2xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4"
                  >
                    <div className="font-display font-bold text-3xl text-brand-500 mb-1">{stat.number}</div>
                    <div className="text-xs font-body text-surface-light5 dark:text-surface-dark5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>

          {/* Right column — photo + bio */}
          <div className="lg:col-span-8">
            {/* Photo */}
            <FadeInSection delay={0.12}>
              <motion.img
                src={profile.photo}
                alt="Himanshu Shrivastava – professional portrait"
                className="rounded-xl border border-surface-light3 dark:border-surface-dark4 shadow-lg object-cover w-full max-w-[260px] aspect-square mb-8"
                whileHover={{ scale: 1.02 }}
                style={{ originX: 0.5, originY: 0.5 }}
              />
            </FadeInSection>
            {/* Bio */}
            <FadeInSection delay={0.15}>
              <div className="space-y-5 mb-12">
                {profile.bio.map((para, i) => (
                  <p key={i} className="text-base md:text-lg font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </FadeInSection>

            {/* Current focus */}
            <FadeInSection delay={0.25}>
              <div className="flex items-start gap-3 p-5 rounded-2xl bg-brand-500/5 border border-brand-500/15 mb-12">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-brand-500/15 flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                </span>
                <div>
                  <span className="text-xs font-mono text-brand-500 dark:text-brand-400 uppercase tracking-wider">Currently focused on</span>
                  <p className="text-sm font-body text-surface-dark dark:text-surface-light3 mt-1">{profile.currentFocus}</p>
                </div>
              </div>
            </FadeInSection>

            {/* Pillars */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <StaggerItem key={title}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="p-5 rounded-2xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4 hover:border-brand-500/30 transition-all duration-300 h-full"
                  >
                    <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center mb-4">
                      <Icon size={16} className="text-brand-500" />
                    </div>
                    <h3 className="font-display font-semibold text-sm text-surface-dark dark:text-surface-light mb-2">{title}</h3>
                    <p className="text-xs font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed">{desc}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
