import { ArrowUp, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons';

export default function Footer() {
  const handleTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-surface-light3 dark:border-surface-dark4 bg-surface-light dark:bg-surface-dark">
      <div className="container-main py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center font-display font-bold text-xs text-surface-dark">H</div>
            <span className="font-display font-medium text-sm text-surface-dark5 dark:text-surface-light4">{profile.name}</span>
          </div>

          {/* Copyright */}
          <p className="text-xs font-body text-surface-light5 dark:text-surface-dark5 text-center">
            © {new Date().getFullYear()} {profile.name}. Designed & built with intention.
          </p>

          {/* Links */}
          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-surface-light3 dark:border-surface-dark4 text-surface-dark5 dark:text-surface-light5 hover:border-brand-500 hover:text-brand-500 transition-all"
            >
              <GithubIcon size={13} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-surface-light3 dark:border-surface-dark4 text-surface-dark5 dark:text-surface-light5 hover:border-brand-500 hover:text-brand-500 transition-all"
            >
              <LinkedinIcon size={13} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-surface-light3 dark:border-surface-dark4 text-surface-dark5 dark:text-surface-light5 hover:border-brand-500 hover:text-brand-500 transition-all"
            >
              <Mail size={13} />
            </a>
            <button
              onClick={handleTop}
              aria-label="Back to top"
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-surface-light3 dark:border-surface-dark4 text-surface-dark5 dark:text-surface-light5 hover:border-brand-500 hover:text-brand-500 transition-all ml-2"
            >
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
