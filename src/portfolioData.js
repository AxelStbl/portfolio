// portfolioData.js
// ADNS Intelligence — Bilingual (EN/FR) content
// Personal site: no services, pricing, booking or client claims.

export const portfolioData = {
  en: {
    meta: {
      title: "ADNS Intelligence — Personal AI & Data Site",
      description: "ADNS Intelligence — a personal site about AI, data and software engineering."
    },
    hero: {
      brand: "ADNS Intelligence",
      tagline: "My Personal Lab for AI & Data",
      intro: "A personal space about the topics I enjoy: artificial intelligence, data and software engineering.",
      cta: "About me"
    },
    about: {
      title: "About",
      subtitle: "AI & Data Engineer",
      content: "MSc in Computer Science from IMT Atlantique. 8+ years of software engineering experience, 5+ years in data science and AI. I like understanding how things work, building prototypes and turning complex ideas into simple tools."
    },
    topics: {
      title: "Topics",
      subtitle: "What I like to explore",
      items: [
        { id: 1, title: "Language Models", description: "Conversational interfaces, retrieval over documents, and what LLMs can and can't do reliably." },
        { id: 2, title: "AI Agents", description: "How models use tools, plan several steps ahead, and recover when something goes wrong." },
        { id: 3, title: "Automation", description: "Connecting tools and models to take care of repetitive tasks." },
        { id: 4, title: "Software & Apps", description: "Web and mobile development, from the first prototype to something people can use." }
      ]
    },
    footer: { text: "ADNS Intelligence · Personal site" }
  },

  fr: {
    meta: {
      title: "ADNS Intelligence — Site personnel IA & Data",
      description: "ADNS Intelligence — site personnel consacré à l'IA, à la data et au développement logiciel."
    },
    hero: {
      brand: "ADNS Intelligence",
      tagline: "Mon laboratoire personnel IA & Data",
      intro: "Un espace personnel autour des sujets qui me plaisent : l'intelligence artificielle, la data et le développement logiciel.",
      cta: "À propos de moi"
    },
    about: {
      title: "À propos",
      subtitle: "Ingénieur IA & Data",
      content: "Ingénieur diplômé de l'IMT Atlantique. 8+ ans d'expérience en développement logiciel, 5+ ans en data science et IA. J'aime comprendre comment les choses fonctionnent, construire des prototypes et transformer des idées complexes en outils simples."
    },
    topics: {
      title: "Sujets",
      subtitle: "Ce que j'aime explorer",
      items: [
        { id: 1, title: "Modèles de langage", description: "Interfaces conversationnelles, recherche dans des documents, et ce que les LLM savent faire ou non de manière fiable." },
        { id: 2, title: "Agents IA", description: "Comment les modèles utilisent des outils, planifient plusieurs étapes et se rattrapent en cas d'erreur." },
        { id: 3, title: "Automatisation", description: "Connecter outils et modèles pour prendre en charge les tâches répétitives." },
        { id: 4, title: "Logiciels & Apps", description: "Développement web et mobile, du premier prototype à un outil réellement utilisable." }
      ]
    },
    footer: { text: "ADNS Intelligence · Site personnel" }
  }
};

// Helpers
export const getContent = (language = 'fr', section = null) => {
  const data = portfolioData[language];
  return section ? data[section] : data;
};

export const getHero = (language = 'fr') => portfolioData[language].hero;
export const getTopics = (language = 'fr') => portfolioData[language].topics;
