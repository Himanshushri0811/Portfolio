import { motion } from 'framer-motion';
import { ArrowDown, Mail, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons';

const roles = profile.roles;

export default function Hero() {
  const handleScroll = (href: string) => {
    document.getElementById(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(245,158,11,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,1) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Warm radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-brand-500/5 dark:bg-brand-500/8 blur-3xl pointer-events-none" />

      <div className="container-main relative z-10 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-5xl">

          {/* Top label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
              <span className="text-2xs font-mono font-medium tracking-widest uppercase text-brand-600 dark:text-brand-400">
                Available for opportunities
              </span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          >
            <h1 className="font-display font-bold text-surface-dark dark:text-surface-light leading-[0.9] tracking-tighter2 mb-6">
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] xl:text-[8rem]">
                Himanshu
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] xl:text-[8rem] text-gradient">
                Shrivastava
              </span>
            </h1>
          </motion.div>

          {/* Roles row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            {roles.map((role, i) => (
              <span key={role} className="flex items-center gap-2">
                <span className="tag">{role}</span>
                {i < roles.length - 1 && (
                  <span className="text-surface-light4 dark:text-surface-dark5 text-xs">·</span>
                )}
              </span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-2xl text-xl sm:text-2xl font-display font-light text-surface-dark dark:text-surface-light3 leading-relaxed mb-4"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="max-w-xl text-base font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed mb-12"
          >
            {profile.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-14"
          >
            <button
              onClick={() => handleScroll('projects')}
              className="btn-primary text-sm"
            >
              Explore Projects
              <ArrowDown size={14} />
            </button>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm"
            >
              View Resume
              <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.85 }}
            className="flex items-center gap-4"
          >
            <span className="text-xs font-mono text-surface-light4 dark:text-surface-dark5 uppercase tracking-widest">Find me on</span>
            <div className="h-px flex-1 max-w-[40px] bg-surface-light3 dark:bg-surface-dark4" />
            <div className="flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-surface-light3 dark:border-surface-dark4 text-surface-dark5 dark:text-surface-light5 hover:border-brand-500 hover:text-brand-500 dark:hover:text-brand-400 transition-all duration-200 hover:scale-105"
              >
                <GithubIcon size={15} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-surface-light3 dark:border-surface-dark4 text-surface-dark5 dark:text-surface-light5 hover:border-brand-500 hover:text-brand-500 dark:hover:text-brand-400 transition-all duration-200 hover:scale-105"
              >
                <LinkedinIcon size={15} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-surface-light3 dark:border-surface-dark4 text-surface-dark5 dark:text-surface-light5 hover:border-brand-500 hover:text-brand-500 dark:hover:text-brand-400 transition-all duration-200 hover:scale-105"
              >
                <Mail size={15} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-surface-light4 dark:text-surface-dark5"
      >
        <span className="text-2xs font-mono uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
