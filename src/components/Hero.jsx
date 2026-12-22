import { getHero } from '../portfolioData';
import Navbar from './Navbar';
import PixelEdge from './PixelEdge';

export default function Hero({ language, setLanguage }) {
  const hero = getHero(language);

  return (
    <header>
      <div className="bg-brand px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <Navbar language={language} setLanguage={setLanguage} />
          <div className="pt-14 pb-12 lg:pt-20 lg:pb-14">
            <h1 className="max-w-6xl font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance text-white sm:text-7xl lg:text-8xl xl:text-9xl">
              {hero.tagline}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white lg:text-xl">{hero.intro}</p>
          </div>
        </div>
      </div>
      <PixelEdge />
    </header>
  );
}
