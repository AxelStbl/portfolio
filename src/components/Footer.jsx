import { getContent } from '../portfolioData';
import PixelEdge from './PixelEdge';

export default function Footer({ language }) {
  const footer = getContent(language, 'footer');

  return (
    <footer>
      <PixelEdge flipped />
      <div className="bg-brand px-6 pt-12 pb-10 text-white lg:px-12 lg:pt-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-xl font-bold">{footer.contactLabel}</h2>
          <a
            href={`mailto:${footer.email}`}
            className="mt-4 inline-block font-display text-xl font-extrabold tracking-tight underline decoration-spark decoration-4 underline-offset-8 transition-colors hover:text-spark sm:text-4xl lg:text-7xl"
          >
            {footer.email}
          </a>
          <p className="mt-20">{footer.text}</p>
        </div>
      </div>
    </footer>
  );
}
