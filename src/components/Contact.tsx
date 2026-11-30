import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Sparkles, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { FadeInSection } from '../utils/animations';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './icons/SocialIcons';

export default function Contact() {
  const socialLinks = [
    { Icon: GithubIcon, label: 'GitHub', href: profile.github, desc: 'See my code' },
    { Icon: LinkedinIcon, label: 'LinkedIn', href: profile.linkedin, desc: 'Connect professionally' },
    { Icon: Mail, label: 'Email', href: `mailto:${profile.email}`, desc: 'Direct message' },
    ...(profile.twitter ? [{ Icon: TwitterIcon, label: 'Twitter / X', href: profile.twitter, desc: 'Follow my work' }] : []),
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-main">
        <div className="divider mb-20" />

        <div className="mb-20">
          <FadeInSection>
            <p className="section-label mb-5">Get In Touch</p>
            <h2 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-surface-dark dark:text-surface-light tracking-tighter2 leading-[0.95] mb-8">
              Let's build
              <br />
              something
              <br />
              <span className="text-gradient">remarkable.</span>
            </h2>
            <p className="max-w-lg text-base font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed">
              I'm open to interesting collaborations, AI engineering roles, full-stack opportunities, 
              and meaningful product projects. If you're working on something ambitious, let's talk.
            </p>
          </FadeInSection>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Primary email CTA */}
          <div className="lg:col-span-3">
            <FadeInSection delay={0.1}>
              <motion.a
                href={`mailto:${profile.email}`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="group flex items-center justify-between p-8 md:p-10 rounded-2xl bg-surface-dark dark:bg-surface-light border border-surface-dark2 dark:border-surface-light2 hover:border-brand-500/50 transition-all duration-300 shadow-xl"
              >
                <div>
                  <span className="text-xs font-mono text-surface-dark5 dark:text-surface-light5 uppercase tracking-widest mb-3 block">Say hello</span>
                  <span className="font-display font-semibold text-xl md:text-2xl text-surface-light dark:text-surface-dark group-hover:text-brand-400 dark:group-hover:text-brand-500 transition-colors break-all">
                    {profile.email}
                  </span>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-surface-dark2 dark:bg-surface-light2 flex items-center justify-center group-hover:bg-brand-500 transition-colors flex-shrink-0 ml-6">
                  <ArrowUpRight size={20} className="text-surface-light dark:text-surface-dark group-hover:text-surface-dark" />
                </div>
              </motion.a>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <div className="flex items-center gap-6 mt-6 px-2">
                <div className="flex items-center gap-2 text-sm text-surface-dark5 dark:text-surface-light5">
                  <MapPin size={13} className="text-brand-500" />
                  {profile.location}
                </div>
                {profile.availableForWork && (
                  <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                    <Sparkles size={13} />
                    Open to opportunities
                  </div>
                )}
              </div>
            </FadeInSection>
          </div>

          {/* Social links */}
          <div className="lg:col-span-2">
            <FadeInSection delay={0.15}>
              <div className="space-y-3">
                {socialLinks.map((link, i) => {
                  const { Icon } = link;
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith('mailto') ? '_self' : '_blank'}
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4 hover:border-brand-500/40 group transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-surface-light dark:bg-surface-dark flex items-center justify-center">
                          <Icon size={15} className="text-surface-dark5 dark:text-surface-light4 group-hover:text-brand-500 transition-colors" />
                        </div>
                        <div>
                          <div className="text-sm font-display font-medium text-surface-dark dark:text-surface-light">{link.label}</div>
                          <div className="text-xs font-body text-surface-light5 dark:text-surface-dark5">{link.desc}</div>
                        </div>
                      </div>
                      <ArrowUpRight size={14} className="text-surface-light5 dark:text-surface-dark5 group-hover:text-brand-500 transition-colors" />
                    </motion.a>
                  );
                })}
              </div>
            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
}
