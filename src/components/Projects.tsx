import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import {
  ExternalLink,
  ArrowUpRight,
  PhoneCall,
  Activity,
  Dumbbell,
  Users,
  BookOpen,
  Ticket,
  Wrench,
  Mic,
  CheckCircle2,
  GitBranch,
} from 'lucide-react';
import { GithubIcon } from './icons/SocialIcons';
import { featuredProjects, otherProjects } from '../data/projects';
import type { Project, SubProject, ProjectPreviewType } from '../data/projects';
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

function IllustrativePreviewFrame({
  accentColor = '#f59e0b',
  label,
  children,
}: {
  accentColor?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="w-full h-full relative overflow-hidden p-5 sm:p-6 flex flex-col justify-between bg-surface-light dark:bg-surface-dark transition-transform duration-500 group-hover:scale-[1.03]"
      style={{
        backgroundImage: `radial-gradient(circle at 85% 15%, ${accentColor}18 0%, transparent 55%), radial-gradient(circle at 15% 85%, ${accentColor}10 0%, transparent 50%)`,
      }}
    >
      {/* Top window bar */}
      <div className="flex items-center justify-between border-b border-surface-light3 dark:border-surface-dark4 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-surface-light4 dark:bg-surface-dark4" />
          <span className="w-2 h-2 rounded-full bg-surface-light4 dark:bg-surface-dark4" />
          <span className="w-2 h-2 rounded-full bg-surface-light4 dark:bg-surface-dark4" />
        </div>
        <span
          className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full border"
          style={{
            color: accentColor,
            borderColor: `${accentColor}30`,
            backgroundColor: `${accentColor}10`,
          }}
        >
          {label}
        </span>
      </div>

      {/* Main illustrative layout */}
      <div className="flex-1 flex flex-col justify-center py-3">{children}</div>
    </div>
  );
}

function ProjectVisualPreview({
  previewType,
  accentColor = '#f59e0b',
  name,
}: {
  previewType?: ProjectPreviewType;
  accentColor?: string;
  name: string;
}) {
  switch (previewType) {
    case 'fitty-ai':
      return (
        <IllustrativePreviewFrame accentColor={accentColor} label="Fitness-Tech SaaS">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="col-span-2 p-3 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4">
              <div className="flex items-center gap-2 mb-3">
                <Activity size={14} style={{ color: accentColor }} />
                <span className="text-[11px] font-mono text-surface-dark dark:text-surface-light font-medium">
                  Workout &amp; Recovery
                </span>
              </div>
              <div className="flex items-end gap-1.5 h-14">
                {[42, 68, 55, 84, 72, 92, 78].map((h, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t-sm transition-all"
                    style={{
                      height: `${h}%`,
                      backgroundColor: idx === 5 ? accentColor : `${accentColor}40`,
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="flex-1 p-2.5 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4 flex flex-col justify-between">
                <Dumbbell size={13} style={{ color: accentColor }} />
                <span className="text-[10px] font-mono text-surface-dark5 dark:text-surface-light5">
                  AI Plans
                </span>
              </div>
              <div className="flex-1 p-2.5 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4 flex flex-col justify-between">
                <CheckCircle2 size={13} style={{ color: accentColor }} />
                <span className="text-[10px] font-mono text-surface-dark5 dark:text-surface-light5">
                  Diet &amp; Gym
                </span>
              </div>
            </div>
          </div>
        </IllustrativePreviewFrame>
      );

    case 'fitty-call-agent':
      return (
        <IllustrativePreviewFrame accentColor={accentColor} label="Voice AI Calling">
          <div className="flex flex-col items-center justify-center gap-3 py-1">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: accentColor }}
              />
              <span className="text-[11px] font-mono text-surface-dark dark:text-surface-light">
                Conversational Voice Agent
              </span>
            </div>
            {/* Waveform bars */}
            <div className="flex items-center justify-center gap-1 h-12">
              {[28, 52, 78, 44, 92, 65, 86, 48, 72, 36, 60, 30].map((h, idx) => (
                <span
                  key={idx}
                  className="w-1.5 rounded-full"
                  style={{
                    height: `${h}%`,
                    backgroundColor: idx % 2 === 0 ? accentColor : `${accentColor}60`,
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4 flex items-center justify-center text-surface-dark5 dark:text-surface-light5">
                <Mic size={13} />
              </span>
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center text-surface-dark"
                style={{ backgroundColor: accentColor }}
              >
                <PhoneCall size={14} />
              </span>
            </div>
          </div>
        </IllustrativePreviewFrame>
      );

    case 'aarohi':
      return (
        <IllustrativePreviewFrame accentColor={accentColor} label="HR-Tech Pipeline">
          <div className="space-y-2">
            {[
              { role: 'Candidate Screening', stage: 'Resume Parsed' },
              { role: 'AI Voice Interview', stage: 'Evaluation Ready' },
              { role: 'Hiring Workflow', stage: 'Shortlisted' },
            ].map((row, idx) => (
              <div
                key={row.role}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4"
              >
                <div className="flex items-center gap-2.5">
                  <Users size={13} style={{ color: accentColor }} />
                  <span className="text-[11px] font-mono text-surface-dark dark:text-surface-light">
                    {row.role}
                  </span>
                </div>
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded-md"
                  style={{
                    backgroundColor: idx === 2 ? `${accentColor}20` : `${accentColor}12`,
                    color: accentColor,
                  }}
                >
                  {row.stage}
                </span>
              </div>
            ))}
          </div>
        </IllustrativePreviewFrame>
      );

    case 'learnova':
      return (
        <IllustrativePreviewFrame accentColor={accentColor} label="EdTech SaaS">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={13} style={{ color: accentColor }} />
                <span className="text-[11px] font-mono text-surface-dark dark:text-surface-light">
                  Progress Track
                </span>
              </div>
              <div className="space-y-2">
                <div className="h-1.5 rounded-full bg-surface-light3 dark:bg-surface-dark4 overflow-hidden">
                  <div className="h-full w-4/5 rounded-full" style={{ backgroundColor: accentColor }} />
                </div>
                <div className="h-1.5 rounded-full bg-surface-light3 dark:bg-surface-dark4 overflow-hidden">
                  <div className="h-full w-3/5 rounded-full" style={{ backgroundColor: `${accentColor}80` }} />
                </div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4 flex flex-col justify-between">
              <span className="text-[11px] font-mono text-surface-dark dark:text-surface-light">
                Tests &amp; Homework
              </span>
              <span
                className="text-[10px] font-mono px-2 py-0.5 rounded-md self-start"
                style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
              >
                Parent Updates
              </span>
            </div>
          </div>
        </IllustrativePreviewFrame>
      );

    case 'supportpulse':
      return (
        <IllustrativePreviewFrame accentColor={accentColor} label="Support & CRM">
          <div className="space-y-2">
            {[
              { title: 'Ticket Triage Queue', status: 'Open' },
              { title: 'Customer Issue Workflow', status: 'In Progress' },
              { title: 'Resolution Tracking', status: 'Resolved' },
            ].map(item => (
              <div
                key={item.title}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4"
              >
                <div className="flex items-center gap-2">
                  <Ticket size={13} style={{ color: accentColor }} />
                  <span className="text-[11px] font-mono text-surface-dark dark:text-surface-light">
                    {item.title}
                  </span>
                </div>
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded-md"
                  style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </IllustrativePreviewFrame>
      );

    case 'instant-mechanic':
      return (
        <IllustrativePreviewFrame accentColor={accentColor} label="Vehicle Service">
          <div className="grid grid-cols-3 gap-2">
            {[
              { step: '01', label: 'Report Issue' },
              { step: '02', label: 'Book Mechanic' },
              { step: '03', label: 'Live Repair' },
            ].map((item, idx) => (
              <div
                key={item.step}
                className="p-3 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono" style={{ color: accentColor }}>
                    {item.step}
                  </span>
                  <Wrench
                    size={12}
                    style={{ color: idx === 1 ? accentColor : undefined }}
                    className={idx === 1 ? '' : 'text-surface-light5 dark:text-surface-dark5'}
                  />
                </div>
                <span className="text-[11px] font-mono text-surface-dark dark:text-surface-light leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </IllustrativePreviewFrame>
      );

    default:
      return (
        <div
          className="w-full h-full flex items-center justify-center relative overflow-hidden"
          style={{ background: `${accentColor}08` }}
        >
          <div className="relative z-10 flex flex-col items-center gap-3" style={{ color: accentColor }}>
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-bold border-2 opacity-60"
              style={{ borderColor: `${accentColor}50`, background: `${accentColor}10` }}
            >
              {name[0]}
            </div>
            <span className="text-xs font-mono opacity-50 uppercase tracking-widest">
              Preview Coming Soon
            </span>
          </div>
        </div>
      );
  }
}

function SubProjectCard({
  subProject,
  parentName,
}: {
  subProject: SubProject;
  parentName: string;
}) {
  return (
    <div className="mt-8 pl-5 md:pl-8 border-l-2 border-brand-500/30 relative">
      <div className="absolute -left-[7px] top-6 w-3 h-3 rounded-full bg-brand-500 border-2 border-surface-light dark:border-surface-dark" />

      <div className="rounded-2xl bg-surface-light2/80 dark:bg-surface-dark2/80 border border-surface-light3 dark:border-surface-dark4 p-6 md:p-7 hover:border-brand-500/30 transition-colors">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Voice-AI visual preview */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-surface-light3 dark:border-surface-dark4 hover:border-brand-500/40 transition-colors aspect-video bg-surface-light dark:bg-surface-dark shadow-lg group">
              {subProject.image ? (
                <img
                  src={subProject.image}
                  alt={`${subProject.name} — voice AI interface preview`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <ProjectVisualPreview
                  previewType={subProject.previewType}
                  accentColor={subProject.accentColor}
                  name={subProject.name}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <a
                  href={subProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-500/90 backdrop-blur-sm border border-brand-500/50 rounded-lg text-surface-dark text-xs font-mono hover:bg-brand-500 transition-colors"
                >
                  <ExternalLink size={12} /> Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Sub-project details */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 text-2xs font-mono uppercase tracking-wider rounded-full border ${statusColors[subProject.status]}`}
              >
                {statusLabels[subProject.status]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-surface-light5 dark:text-surface-dark5">
                <GitBranch size={12} className="text-brand-500" />
                Part of {parentName.split('—')[0].trim()} Ecosystem
              </span>
            </div>

            <h4 className="font-display font-bold text-xl md:text-2xl text-surface-dark dark:text-surface-light tracking-tight mb-1.5">
              {subProject.name}
            </h4>
            <p className="text-sm font-display font-medium text-brand-500 dark:text-brand-400 mb-3">
              {subProject.tagline}
            </p>
            <p className="text-sm font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed mb-4">
              {subProject.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {subProject.tech.map(t => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href={subProject.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
              >
                <ExternalLink size={13} /> Live Demo
              </a>
            </div>
          </div>
        </div>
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
    <FadeInSection delay={index * 0.08}>
      <div>
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${isEven ? '' : 'lg:grid-flow-dense'}`}
        >
          {/* Image / Visual Preview */}
          <div className={isEven ? '' : 'lg:col-start-2'}>
            <motion.div
              style={{ rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
              onMouseMove={handleMouse}
              onMouseLeave={handleMouseLeave}
              className="relative rounded-2xl overflow-hidden border border-surface-light3 dark:border-surface-dark4 hover:border-brand-500/40 transition-colors aspect-video bg-surface-light2 dark:bg-surface-dark2 shadow-xl group"
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.name} — product showcase preview`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <ProjectVisualPreview
                  previewType={project.previewType}
                  accentColor={project.accentColor}
                  name={project.name}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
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
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-500/90 backdrop-blur-sm border border-brand-500/50 rounded-lg text-surface-dark text-xs font-mono hover:bg-brand-500 transition-colors"
                      onClick={e => e.stopPropagation()}
                    >
                      <ExternalLink size={12} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <div className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}>
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 text-2xs font-mono uppercase tracking-wider rounded-full border ${statusColors[project.status]}`}
              >
                {statusLabels[project.status]}
              </span>
              <span className="text-xs font-mono text-surface-light5 dark:text-surface-dark5">
                {project.year}
              </span>
            </div>

            <h3 className="font-display font-bold text-3xl md:text-4xl text-surface-dark dark:text-surface-light tracking-tight mb-2">
              {project.name}
            </h3>
            <p className="text-base font-display font-medium text-brand-500 dark:text-brand-400 mb-4">
              {project.tagline}
            </p>
            <p className="text-sm font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed mb-5">
              {project.description}
            </p>

            <div className="space-y-3 mb-6">
              <div className="p-3.5 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4">
                <p className="text-2xs font-mono uppercase tracking-wider text-surface-light5 dark:text-surface-dark5 mb-1">
                  Problem
                </p>
                <p className="text-xs text-surface-dark5 dark:text-surface-light5">{project.problem}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-surface-light2 dark:bg-surface-dark2 border border-surface-light3 dark:border-surface-dark4">
                <p className="text-2xs font-mono uppercase tracking-wider text-surface-light5 dark:text-surface-dark5 mb-1">
                  My Role
                </p>
                <p className="text-xs text-surface-dark5 dark:text-surface-light5">
                  {project.contribution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tech.map(t => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
                >
                  <ExternalLink size={13} /> Live Demo
                </a>
              )}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs py-2 px-4"
                >
                  <GithubIcon size={13} /> GitHub
                </a>
              ) : (
                <span className="btn-secondary text-xs py-2 px-4 opacity-40 cursor-not-allowed pointer-events-none">
                  <GithubIcon size={13} /> Private Repo
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Connected Sub-Projects (e.g. Fitty Call Agent under Fitty AI) */}
        {project.subProjects?.map(sub => (
          <SubProjectCard key={sub.id} subProject={sub} parentName={project.name} />
        ))}
      </div>
    </FadeInSection>
  );
}

function OtherProjectCard({ project }: { project: Project }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="card-hover p-6 flex flex-col h-full group">
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm"
          style={{ background: `${project.accentColor}15`, color: project.accentColor }}
        >
          {project.name[0]}
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-full border ${statusColors[project.status]}`}
          >
            {statusLabels[project.status]}
          </span>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-surface-light5 dark:text-surface-dark5 hover:text-brand-500 transition-colors"
            >
              <GithubIcon size={14} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-surface-light5 dark:text-surface-dark5 hover:text-brand-500 transition-colors"
            >
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>

      <div className="flex-1">
        <h3 className="font-display font-semibold text-base text-surface-dark dark:text-surface-light mb-1 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors">
          {project.name}
        </h3>
        <p className="text-xs font-display font-medium text-brand-500 dark:text-brand-400 mb-3">
          {project.tagline}
        </p>
        <p className="text-xs font-body text-surface-dark5 dark:text-surface-light5 leading-relaxed mb-4">
          {project.description}
        </p>
      </div>

      {project.demo && (
        <div className="mb-4">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs py-1.5 px-3 inline-flex items-center gap-1.5"
          >
            <ExternalLink size={12} /> Live Demo
          </a>
        </div>
      )}

      <div className="flex flex-wrap gap-1 mt-auto pt-4 border-t border-surface-light3 dark:border-surface-dark4">
        {project.tech.slice(0, 4).map(t => (
          <span
            key={t}
            className="text-2xs font-mono text-surface-light5 dark:text-surface-dark5 bg-surface-light3 dark:bg-surface-dark4 px-2 py-0.5 rounded-md"
          >
            {t}
          </span>
        ))}
        {project.tech.length > 4 && (
          <span className="text-2xs font-mono text-surface-light5 dark:text-surface-dark5">
            +{project.tech.length - 4}
          </span>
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
            <h3 className="font-display font-semibold text-2xl text-surface-dark dark:text-surface-light">
              Other Projects
            </h3>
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
