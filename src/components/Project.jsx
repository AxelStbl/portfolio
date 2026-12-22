import { getContent } from '../portfolioData';

// Each tab takes its colours from the site it shows. The offsets keep earlier tabs visible while cards stack.
const tabs = {
  tanger: 'top-0 bg-[#a9c4e2] text-[#0b1f30]',
  fez: 'top-14 bg-[#12211c] text-[#f0e6d2]',
  essaouira: 'top-28 bg-[#f4c430] text-[#0b1f30]',
  dakhla: 'top-42 bg-[#c73a22] text-white',
};

export default function Project({ language }) {
  const project = getContent(language, 'project');

  return (
    <section id="project" className="px-6 pt-16 pb-20 lg:px-12 lg:pt-20 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-brand">{project.title}</h2>
            <p className="mt-4 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-balance lg:text-6xl">{project.name}</p>
          </div>
          <p className="text-lg leading-relaxed text-ink/80 lg:col-span-5">{project.description}</p>
        </div>

        <div className="mt-12 lg:mt-16">
          {project.sites.map((site) => (
            <figure key={site.id} className={`sticky ${tabs[site.id]}`}>
              <figcaption className="flex h-14 items-center justify-between gap-4 px-4 lg:px-6">
                <span className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="font-display text-lg leading-tight font-extrabold sm:text-xl">{site.city}</span>
                  <span className="truncate text-xs sm:text-base">{site.note}</span>
                </span>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${project.linkLabel} : ${site.city}`}
                  className="shrink-0 py-2 text-sm font-semibold underline underline-offset-4 hover:no-underline sm:text-base"
                >
                  {project.linkLabel}
                </a>
              </figcaption>
              <picture>
                <source media="(max-width: 639px)" srcSet={`/morocco/${site.id}-mobile.webp`} width="780" height="1280" />
                <img
                  src={`/morocco/${site.id}.webp`}
                  alt={site.alt}
                  width="1920"
                  height="1200"
                  loading="lazy"
                  className="h-auto max-h-[62svh] w-full object-cover object-top"
                />
              </picture>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
