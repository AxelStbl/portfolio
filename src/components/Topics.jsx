import { getTopics } from '../portfolioData';

export default function Topics({ language }) {
  const { subtitle, items } = getTopics(language);

  return (
    <section id="topics" className="px-6 pb-16 lg:px-12 lg:pb-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 font-display text-xl font-bold text-brand">{subtitle}</h2>
        <ul className="border-b border-ink/15">
          {items.map((topic) => (
            <li key={topic.id} className="grid gap-3 border-t border-ink/15 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-12">
              <h3 className="font-display text-3xl font-extrabold tracking-tight lg:col-span-7 lg:text-5xl">{topic.title}</h3>
              <p className="max-w-prose text-lg leading-relaxed text-ink/80 lg:col-span-5">{topic.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
