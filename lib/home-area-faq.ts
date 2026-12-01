import { BUSINESS, SITE_URL } from '@/lib/site-contact';

/**
 * Single source for homepage area FAQ: visible accordion + FAQPage JSON-LD.
 * Keep questions unique — duplicates break rich-result quality.
 */
export const HOME_AREA_FAQ = [
  {
    question: 'What is Tule Springs Fossil Beds National Monument?',
    answer:
      'Tule Springs Fossil Beds National Monument protects about 22,650 acres and was established on December 19, 2014. The monument has no street address. The South Unit is accessed at Aliante Parkway and Moonlight Falls Avenue in North Las Vegas.',
  },
  {
    question: 'Where is Floyd Lamb Park at Tule Springs?',
    answer:
      'Floyd Lamb Park at Tule Springs is a 680-acre City of Las Vegas park at 9200 Tule Springs Road, Las Vegas, NV 89131. It is not in the City of North Las Vegas and is not part of The Villages at Tule Springs master plan.',
  },
  {
    question: 'Where is The Villages at Tule Springs?',
    answer:
      'The Villages at Tule Springs is a master plan in the City of North Las Vegas along the 215 Beltway. Home listings for this area are often filed in ZIP codes 89084 and 89086.',
  },
  {
    question: 'How can I search homes for sale in the Tule Springs area?',
    answer: `Use the home search on this site to browse current listings, or call Dr. Jan Duffy at ${BUSINESS.phoneDisplay} for guidance on homes in Tule Springs and North Las Vegas. She can help you schedule showings and walk through offers and closing steps.`,
  },
] as const;

function assertUniqueFaqQuestions(items: readonly { question: string }[]): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.question)) {
      throw new Error(`Duplicate home FAQ question (accordion and FAQPage must stay unique): ${item.question}`);
    }
    seen.add(item.question);
  }
}

assertUniqueFaqQuestions(HOME_AREA_FAQ);

export const homeAreaFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#home-area-faq`,
  mainEntity: HOME_AREA_FAQ.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
} as const;

/** FAQPage JSON-LD script body with '<' escaped for safe inline embedding. */
export function homeAreaFaqJsonLdHtml(): string {
  return JSON.stringify(homeAreaFaqJsonLd).replace(/</g, '\\u003c');
}
