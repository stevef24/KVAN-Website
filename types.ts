export type Language = 'en' | 'fa';
export type Theme = 'light' | 'dark';
export type View = 'landing' | 'journey';

export enum JourneyStep {
  DREAM = 0,
  FEAR = 1,
  FREEDOM = 2,
}

export interface ContentStrings {
  nav: {
    philosophy: string;
    about: string;
    contact: string;
    book: string;
  };
  journey: {
    step1: {
      title: string;
      subtitle: string;
      placeholder: string;
      button: string;
    };
    step2: {
      title: string;
      subtitlePlaceholder: string;
      cardDoubter: string;
      cardProcrastinator: string;
      cardCritic: string;
      cardOther: string;
      button: string;
    };
    step3: {
      title: string;
      cta: string;
    };
    loading: string;
  };
  sections: {
    hero: {
      title1: string;
      title2: string;
      subtitle: string;
      cta: string;
    };
    philosophy: {
      title: string;
      quote: string;
      pillars: { title: string; desc: string }[];
    };
    testimonials: {
      title: string;
      items: { quote: string; author: string; role: string }[];
    };
    about: {
      title: string;
      content: string;
    };
    booking: {
      title: string;
      desc: string;
      button: string;
    };
    contact: {
      title: string;
      subtitle: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      submitButton: string;
    };
  };
  footer: {
    rights: string;
  }
}