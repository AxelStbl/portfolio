import { getContent } from '../portfolioData';

export default function About({ language }) {
  const about = getContent(language, 'about');

  return (
    <section id="about" className="border-t border-ink/15 px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-brand">{about.title}</h2>
          <p className="mt-6 font-display text-3xl leading-snug font-semibold text-pretty lg:text-4xl lg:leading-snug">
            {about.content}
          </p>
        </div>
        <dl className="self-end lg:col-span-4 lg:col-start-9">
          {about.facts.map((fact) => (
            <div key={fact.label} className="border-t border-ink/15 py-4">
              <dt className="text-ink/70">{fact.label}</dt>
              <dd className="mt-1 text-lg font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
