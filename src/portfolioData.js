// portfolioData.js
// ADNS Intelligence — Bilingual (EN/FR) content
// Personal site: no services, pricing, booking or client claims. The contact email is fine, a sales pitch around it is not.

export const portfolioData = {
  en: {
    nav: [
      { label: "Project", href: "#project" },
      { label: "About", href: "#about" },
      { label: "Topics", href: "#topics" }
    ],
    meta: {
      title: "ADNS Intelligence — Personal AI & Data Site",
      description: "ADNS Intelligence — a personal site about AI, data and software engineering."
    },
    hero: {
      brand: "ADNS Intelligence",
      tagline: "My personal lab for AI & data",
      intro: "A personal space about the topics I enjoy: artificial intelligence, data and software engineering."
    },
    about: {
      title: "About",
      subtitle: "AI & Data Engineer",
      facts: [
        { label: "Education", value: "MSc in Computer Science, IMT Atlantique" },
        { label: "Software engineering", value: "8+ years" },
        { label: "Data science and AI", value: "5+ years" }
      ],
      content: "I like understanding how things work, building prototypes and turning complex ideas into simple tools."
    },
    topics: {
      title: "Topics",
      subtitle: "What I like to explore",
      items: [
        { id: 1, title: "Language Models", description: "Conversational interfaces, retrieval over documents, and what LLMs can and can't do reliably." },
        { id: 2, title: "AI Agents", description: "How models use tools, plan several steps ahead, and recover when something goes wrong." },
        { id: 3, title: "Automation", description: "Connecting tools and models to take care of repetitive tasks." },
        { id: 4, title: "Software & Apps", description: "Web and mobile development, from the first prototype to something people can use." },
        { id: 5, title: "SEO & GEO", description: "Helping content get found in search engines, and understood and cited by AI assistants (Generative Engine Optimization)." }
      ]
    },
    project: {
      title: "Project",
      linkLabel: "Visit site",
      name: "Four Moroccan cities, four identities",
      description: "Travel concierge sites built as a volunteer for someone close to me. One shared codebase, a design of its own for each city, two or three languages, and a real testing ground for SEO and GEO.",
      sites: [
        { id: "tanger", url: "https://tangerconcierge.com/", city: "Tangier", note: "The strait as a guiding line", alt: "Tangier site: large italic lettering and an arch-shaped photo of the medina at dusk" },
        { id: "fez", url: "https://fezconcierge.com/", city: "Fez", note: "Zellige green and gold", alt: "Fez site: gold lettering over the rooftops of the medina" },
        { id: "essaouira", url: "https://vacancesessaouira.com/", city: "Essaouira", note: "Fishing-boat blue, bright yellow", alt: "Essaouira site: blue background and a photo of the port's blue boats" },
        { id: "dakhla", url: "https://vacances-dakhla.com/", city: "Dakhla", note: "Wide letters for wide spaces", alt: "Dakhla site: very wide lettering above a photo of the lagoon" }
      ]
    },
    footer: {
      text: "ADNS Intelligence · Personal site",
      contactLabel: "Contact",
      email: "adnsintelligence@gmail.com"
    }
  },

  fr: {
    nav: [
      { label: "Projet", href: "#project" },
      { label: "À propos", href: "#about" },
      { label: "Sujets", href: "#topics" }
    ],
    meta: {
      title: "ADNS Intelligence — Site personnel IA & Data",
      description: "ADNS Intelligence — site personnel consacré à l'IA, à la data et au développement logiciel."
    },
    hero: {
      brand: "ADNS Intelligence",
      tagline: "Mon laboratoire personnel IA & data",
      intro: "Un espace personnel autour des sujets qui me plaisent : l'intelligence artificielle, la data et le développement logiciel."
    },
    about: {
      title: "À propos",
      subtitle: "Ingénieur IA & Data",
      facts: [
        { label: "Formation", value: "Ingénieur diplômé de l'IMT Atlantique" },
        { label: "Développement logiciel", value: "8+ ans" },
        { label: "Data science et IA", value: "5+ ans" }
      ],
      content: "J'aime comprendre comment les choses fonctionnent, construire des prototypes et transformer des idées complexes en outils simples."
    },
    topics: {
      title: "Sujets",
      subtitle: "Ce que j'aime explorer",
      items: [
        { id: 1, title: "Modèles de langage", description: "Interfaces conversationnelles, recherche dans des documents, et ce que les LLM savent faire ou non de manière fiable." },
        { id: 2, title: "Agents IA", description: "Comment les modèles utilisent des outils, planifient plusieurs étapes et se rattrapent en cas d'erreur." },
        { id: 3, title: "Automatisation", description: "Connecter outils et modèles pour prendre en charge les tâches répétitives." },
        { id: 4, title: "Logiciels & Apps", description: "Développement web et mobile, du premier prototype à un outil réellement utilisable." },
        { id: 5, title: "SEO & GEO", description: "Rendre un contenu visible dans les moteurs de recherche, et compris et cité par les assistants IA (Generative Engine Optimization)." }
      ]
    },
    project: {
      title: "Projet",
      linkLabel: "Voir le site",
      name: "Quatre villes du Maroc, quatre identités",
      description: "Des sites de conciergerie de voyage réalisés bénévolement pour une proche. Une seule base de code, un design propre à chaque ville, deux ou trois langues, et un vrai terrain d'essai pour le SEO et le GEO.",
      sites: [
        { id: "tanger", url: "https://tangerconcierge.com/", city: "Tanger", note: "Le détroit comme fil conducteur", alt: "Site de Tanger : grandes lettres italiques et photo en arche de la médina au crépuscule" },
        { id: "fez", url: "https://fezconcierge.com/", city: "Fès", note: "Vert zellige et or", alt: "Site de Fès : lettres dorées sur les toits de la médina" },
        { id: "essaouira", url: "https://vacancesessaouira.com/", city: "Essaouira", note: "Bleu des barques, jaune franc", alt: "Site d'Essaouira : fond bleu et photo des barques bleues du port" },
        { id: "dakhla", url: "https://vacances-dakhla.com/", city: "Dakhla", note: "Lettres larges, grands espaces", alt: "Site de Dakhla : lettres très larges au-dessus d'une photo de la lagune" }
      ]
    },
    footer: {
      text: "ADNS Intelligence · Site personnel",
      contactLabel: "Contact",
      email: "adnsintelligence@gmail.com"
    }
  }
};

// Helpers
export const getContent = (language = 'fr', section = null) => {
  const data = portfolioData[language];
  return section ? data[section] : data;
};

export const getHero = (language = 'fr') => portfolioData[language].hero;
export const getTopics = (language = 'fr') => portfolioData[language].topics;
