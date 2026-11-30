import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './icons/SocialIcons';
import { featuredProjects, otherProjects } from '../data/projects';
import type { Project } from '../data/projects';
import { FadeInSection, StaggerContainer, StaggerItem } from '../utils/animations';

const statusColors: Record<string, string> = {
  live: 'bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/20',
  completed: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/20',
  'in-development': 'bg-brand-500/15 text-brand-600 dark:text-brand-400 border-brand-500/20',
  prototype: 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/20',
};

const statusLabels: Record<string, string> = {
  live: 'Live',
  completed: 'Completed',
  'in-development': 'In Development',
  prototype: 'Prototype',
};

function ProjectImagePlaceholder({ project }: { project: Project }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center relative overflow-hidden"
      style={{ background: `${project.accentColor}08` }}
    >
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, ${project.accentColor}40 0%, transparent 60%), radial-gradient(circle at 70% 50%, ${project.accentColor}20 0%, transparent 50%)`,
          }}
        />
      </div>
      <div
        className="relative z-10 flex flex-col items-center gap-3"
        style={{ color: project.accentColor }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-bold border-2 opacity-60"
          style={{ borderColor: `${project.accentColor}50`, background: `${project.accentColor}10` }}
        >
          {project.name[0]}
        </div>
        <span className="text-xs font-mono opacity-50 uppercase tracking-widest">Preview Coming Soon</span>
      </div>
    </div>
  );
}

function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
  const isEven = index % 2 === 0;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-4, 4]);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 30 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <FadeInSection delay={index * 0.1}>
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${isEven ? '' : 'lg:grid-flow-dense'}`}>
        {/* Image */}
        <div className={isEven ? '' : 'lg:col-start-2'}>
          <motion.div
            style={{ rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
            onMouseMove={handleMouse}
            onMouseLeave={handleMouseLeave}
            className="relative rounded-2xl overflow-hidden border border-surface-light3 dark:border-surface-dark4 aspect-video bg-surface-light2 dark:bg-surface-dark2 shadow-xl cursor-none group"
          >
            {project.image ? (
              <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
            ) : (
              <ProjectImagePlaceholder project={project} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div className="flex gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-light/10 backdrop-blur-sm border border-surface-light/20 rounded-lg text-white text-xs font-mono hover:bg-surface-light/20 transition-colors"
                    onClick={e => e.stopPropagation()}
                  >
                    <GithubIcon size={12} /> Code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-500/80 backdrop-blur-sm border border-brand-500/50 rounded-lg text-surface-dark text-xs font-mono hover:bg-brand-500 transition-colors"
                    onClick={e => e.stopPropagation()}
                  >
                    <ExternalLink size={12} /> Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}>
          <div className="flex items-center gap-3 mb-4">
            <span className={`inline-flex items-center px-2.5 py-0.5 text-2xs font-mono uppercase tracking-wider rounded-full border ${statusColors[project.status]}`}>
              {statusLabels[project.status]}
            </span>
            <span className="text-xs font-mono text-surface-light5 dark:text-surface-dark5">{project.year}</span>
          </div>

          <h3 className="font-display font-bold text-3xl md:text-4xl text-surface-dark dark:text-surface-light tracking-tight mb-2">
            {project.name}
          </h3>
          <p className="text-base font-display font-medium text-brand-500 dark:text-brand-400 mb-4">{project.tagline}</p>
          <p className="text-sm font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed mb-5">{project.description}</p>

          <div className="space-y-3 mb-6">
            <div className="p-3.5 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4">
              <p className="text-2xs font-mono uppercase tracking-wider text-surface-light5 dark:text-surface-dark5 mb-1">Problem</p>
              <p className="text-xs text-surface-dark5 dark:text-surface-light5">{project.problem}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4">
              <p className="text-2xs font-mono uppercase tracking-wider text-surface-light5 dark:text-surface-dark5 mb-1">My Role</p>
              <p className="text-xs text-surface-dark5 dark:text-surface-light5">{project.contribution}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs py-2 px-4">
                <GithubIcon size={13} /> GitHub
              </a>
            ) : (
              <span className="btn-secondary text-xs py-2 px-4 opacity-40 cursor-not-allowed pointer-events-none">
                <GithubIcon size={13} /> Private Repo
              </span>
            )}
            {project.demo ? (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs py-2 px-4">
                <ExternalLink size={13} /> Live Demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}

function OtherProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="card-hover p-6 flex flex-col h-full group"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm"
          style={{ background: `${project.accentColor}15`, color: project.accentColor }}
        >
          {project.name[0]}
        </div>
        <div className="flex items-center gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-surface-light5 dark:text-surface-dark5 hover:text-brand-500 transition-colors">
              <GithubIcon size={14} />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-surface-light5 dark:text-surface-dark5 hover:text-brand-500 transition-colors">
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>

      <div className="flex-1">
        <h3 className="font-display font-semibold text-base text-surface-dark dark:text-surface-light mb-1 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors">
          {project.name}
        </h3>
        <p className="text-xs font-display font-medium text-brand-500 dark:text-brand-400 mb-3">{project.tagline}</p>
        <p className="text-xs font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed mb-4">{project.description}</p>
      </div>

      <div className="flex flex-wrap gap-1 mt-auto pt-4 border-t border-surface-light3 dark:border-surface-dark4">
        {project.tech.slice(0, 4).map(t => (
          <span key={t} className="text-2xs font-mono text-surface-light5 dark:text-surface-dark5 bg-surface-light3 dark:bg-surface-dark4 px-2 py-0.5 rounded-md">{t}</span>
        ))}
        {project.tech.length > 4 && (
          <span className="text-2xs font-mono text-surface-light5 dark:text-surface-dark5">+{project.tech.length - 4}</span>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-main">
        <div className="divider mb-20" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <FadeInSection>
              <p className="section-label mb-5">Featured Work</p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-surface-dark dark:text-surface-light tracking-tight leading-[1.1]">
                Products I've built.
              </h2>
            </FadeInSection>
          </div>
          <FadeInSection delay={0.1}>
            <p className="text-sm text-surface-dark5 dark:text-surface-light5 max-w-xs">
              Real projects. Real problems. Real solutions — from AI voice assistants to full-scale SaaS platforms.
            </p>
          </FadeInSection>
        </div>

        <div className="space-y-24 mb-24">
          {featuredProjects.map((project, i) => (
            <FeaturedProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <FadeInSection>
          <div className="flex items-center gap-4 mb-10">
            <h3 className="font-display font-semibold text-2xl text-surface-dark dark:text-surface-light">Other Projects</h3>
            <div className="h-px flex-1 bg-surface-light3 dark:bg-surface-dark4" />
          </div>
        </FadeInSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherProjects.map(project => (
            <StaggerItem key={project.id}>
              <OtherProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

