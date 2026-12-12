
export type Translation = {
  navigation: {
    home: string;
    library: string;
    philosophy: string;
    sciences: string;
    about: string;
    explore: string;
  };

  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    explore: string;
    begin: string;
  };

  introduction: {
    eyebrow: string;
    title: string;
    description: string;
  };

  library: {
    eyebrow: string;
    title: string;
    description: string;
    explore: string;
    categories: {
      number: string;
      title: string;
      sanskrit: string;
      description: string;
      symbol: string;
      href: string;
    }[];
  };

  journey: {
    eyebrow: string;
    title: string;
    levels: {
      number: string;
      title: string;
      description: string;
    }[];
  };

  about: {
    title: string;
    accent: string;
    description: string;
  };

  footer: {
    tagline: string;
    copyright: string;
  };
};

export type Locale = "en" | "th";