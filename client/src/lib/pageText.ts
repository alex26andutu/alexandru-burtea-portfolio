/*
 * Text that belongs to a URL rather than to a section: <title>, meta
 * description and, on category pages, the H1 and intro paragraph.
 * Used both by the pages themselves and by the build-time prerender, which
 * writes it into each page's static <head>.
 *
 * DRAFT: the category intros below are drafts for Alexandru to review.
 * They only restate what the portfolio blurbs already say; nothing about
 * materials, clients or methods has been added.
 */

import type { PhotoCategory } from './photos';
import type { Language } from './routes';

export interface PageText {
  title: string;
  description: string;
}

export interface CategoryText extends PageText {
  h1: string;
  intro: string;
}

export const HOME_TEXT: Record<Language, PageText> = {
  nl: {
    title: 'Alexandru Burtea — Meubelmaker & Interieurbouwer',
    description:
      'Alexandru Burtea — meubelmaker & interieurbouwer met 10+ jaar ervaring in maatwerk meubelen, keukens en kasten. Werkzaam in Nederland.',
  },
  en: {
    title: 'Alexandru Burtea | Custom furniture maker',
    description:
      'Alexandru Burtea, custom furniture maker with 10+ years of experience in made-to-measure furniture, kitchens and wardrobes. Working in the Netherlands.',
  },
};

export const CATEGORY_TEXT: Partial<Record<PhotoCategory, Record<Language, CategoryText>>> = {
  kitchen: {
    nl: {
      title: 'Keukens op maat | Alexandru Burtea',
      description: 'Keukens op maat van meubelmaker Alexandru Burtea: eilanden, hoge apparatenkasten, greeploze en gegroefde fronten.',
      h1: 'Keukens',
      intro: 'Dit zijn keukens waaraan ik heb gewerkt. Eilanden, hoge kasten voor inbouwapparatuur, greeploze fronten en fronten met groeven. Elke keuken is op maat gemaakt voor de ruimte waar hij staat.',
    },
    en: {
      title: 'Custom kitchens | Alexandru Burtea',
      description: 'Custom kitchens by furniture maker Alexandru Burtea: islands, tall appliance units, handleless and fluted fronts.',
      h1: 'Kitchens',
      intro: 'These are kitchens I have worked on. Islands, tall units for built-in appliances, handleless fronts and fluted fronts. Each one is made to fit the room it stands in.',
    },
  },
  living_room: {
    nl: {
      title: 'Woonkamermeubels op maat | Alexandru Burtea',
      description: 'Woonkamermeubels op maat van meubelmaker Alexandru Burtea: mediawanden, zwevende kasten, dressoirs en inbouwkasten.',
      h1: 'Woonkamers',
      intro: 'Meubels voor de woonkamer: mediawanden, zwevende kasten, dressoirs en inbouwkasten. Ze worden op maat gemaakt, zodat ze precies in de wand of nis passen.',
    },
    en: {
      title: 'Custom living room furniture | Alexandru Burtea',
      description: 'Custom living room furniture by furniture maker Alexandru Burtea: media walls, floating units, sideboards and built-in shelving.',
      h1: 'Living rooms',
      intro: 'Furniture for the living room: media walls, floating units, sideboards and built-in cupboards. Each piece is made to size, so it fits the wall or recess exactly.',
    },
  },
  bedroom_wardrobe: {
    nl: {
      title: 'Slaapkamers en kasten op maat | Alexandru Burtea',
      description: 'Kasten op maat van meubelmaker Alexandru Burtea: inloopkasten, kledingkasten, kaptafels en kasten met glazen deuren.',
      h1: 'Slaapkamers en kasten',
      intro: 'Inloopkasten, kledingkasten, kaptafels en kasten met glazen deuren. Een kast op maat kan doorlopen tot het plafond en benut ook de hoeken die een standaardkast laat liggen.',
    },
    en: {
      title: 'Bedrooms and fitted wardrobes | Alexandru Burtea',
      description: 'Fitted wardrobes by furniture maker Alexandru Burtea: walk-in wardrobes, fitted cupboards, dressing tables and glazed-door units.',
      h1: 'Bedrooms and wardrobes',
      intro: 'Walk-in wardrobes, fitted wardrobes, dressing tables and units with glass doors. A made-to-measure wardrobe can run up to the ceiling and uses the corners a standard one leaves empty.',
    },
  },
  hallway: {
    nl: {
      title: 'Gangkasten op maat | Alexandru Burtea',
      description: 'Meubels op maat voor de gang van meubelmaker Alexandru Burtea: entreemeubels, garderobekasten en kasten over de volle hoogte.',
      h1: 'Gangen',
      intro: 'Entreemeubels, garderobekasten en kasten over de volle hoogte voor de gang. In een smalle gang telt elke centimeter, dus alles wordt op de ruimte afgestemd.',
    },
    en: {
      title: 'Custom hallway storage | Alexandru Burtea',
      description: 'Custom hallway furniture by furniture maker Alexandru Burtea: entrance units, coat storage and full-height cupboards.',
      h1: 'Hallways',
      intro: 'Entrance units, coat storage and full-height cupboards for the hallway. In a narrow hallway every centimetre counts, so each unit is sized to the space.',
    },
  },
  bathroom: {
    nl: {
      title: 'Badkamermeubels op maat | Alexandru Burtea',
      description: 'Badkamermeubels op maat van meubelmaker Alexandru Burtea: badmeubels en badkamerkasten, ook met lade-indelingen op maat.',
      h1: 'Badkamers',
      intro: 'Badmeubels en kasten voor de badkamer, ook met lade-indelingen op maat. Elk meubel wordt gemaakt op de maten van de badkamer waar het komt.',
    },
    en: {
      title: 'Custom bathroom furniture | Alexandru Burtea',
      description: 'Custom bathroom furniture by furniture maker Alexandru Burtea: vanity units and bathroom storage, including fitted drawer interiors.',
      h1: 'Bathrooms',
      intro: 'Vanity units and bathroom cupboards, some with made-to-measure drawer interiors. Each piece is made to the measurements of the bathroom it goes in.',
    },
  },
  office_reception: {
    nl: {
      title: 'Kantoren en recepties op maat | Alexandru Burtea',
      description: 'Zakelijk interieur op maat van meubelmaker Alexandru Burtea: ontvangstbalies, kastenwanden voor kantoren en zakelijke inrichting.',
      h1: 'Kantoren en recepties',
      intro: 'Ontvangstbalies, kastenwanden voor kantoren en ander zakelijk interieur. Deze meubels moeten tegen dagelijks gebruik door veel mensen kunnen.',
    },
    en: {
      title: 'Offices and reception desks | Alexandru Burtea',
      description: 'Commercial interiors by furniture maker Alexandru Burtea: reception desks, office storage walls and commercial fit-outs.',
      h1: 'Offices and receptions',
      intro: 'Reception desks, storage walls for offices and other commercial interiors. This furniture has to stand up to daily use by a lot of people.',
    },
  },
};

export const NOT_FOUND_TEXT: Record<Language, { title: string; label: string; body: string; back: string }> = {
  nl: {
    title: 'Pagina niet gevonden | Alexandru Burtea',
    label: 'Pagina niet gevonden',
    body: 'Deze pagina bestaat niet. Misschien is hij verplaatst of verwijderd.',
    back: 'Terug naar de startpagina',
  },
  en: {
    title: 'Page not found | Alexandru Burtea',
    label: 'Page not found',
    body: 'This page does not exist. It may have been moved or removed.',
    back: 'Back to the homepage',
  },
};

/* Breadcrumb and gallery labels on category pages. */
export const CATEGORY_UI: Record<Language, { home: string; breadcrumb: string; other: string }> = {
  nl: { home: 'Home', breadcrumb: 'Kruimelpad', other: 'Andere categorieën' },
  en: { home: 'Home', breadcrumb: 'Breadcrumb', other: 'Other categories' },
};
