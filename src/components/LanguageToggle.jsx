const languages = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
];

export default function LanguageToggle({ language, setLanguage }) {
  return (
    <div className="flex gap-1">
      {languages.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          aria-label={label}
          aria-pressed={language === code}
          className={`px-3 py-2 text-sm font-semibold uppercase cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            language === code ? 'bg-white text-brand' : 'text-white hover:bg-white/15'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
