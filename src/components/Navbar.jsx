import { getContent } from '../portfolioData';
import LanguageToggle from './LanguageToggle';

export default function Navbar({ language, setLanguage }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6">
      <a href="#" className="flex items-end font-display text-3xl font-extrabold leading-none text-white" aria-label="ADNS Intelligence">
        adns
        {/* The three pixels from the logo */}
        <svg viewBox="0 0 12 12" className="mb-3 ml-1 size-4 fill-spark" aria-hidden="true">
          <rect x="0" y="7" width="5" height="5" />
          <rect x="4" y="2" width="3" height="3" />
          <rect x="8" y="0" width="4" height="4" />
        </svg>
      </a>

      <nav className="order-last flex w-full gap-6 sm:order-none sm:ml-auto sm:w-auto">
        {getContent(language, 'nav').map((link) => (
          <a key={link.href} href={link.href} className="py-1 font-medium text-white underline-offset-8 hover:underline">
            {link.label}
          </a>
        ))}
      </nav>

      <LanguageToggle language={language} setLanguage={setLanguage} />
    </div>
  );
}
