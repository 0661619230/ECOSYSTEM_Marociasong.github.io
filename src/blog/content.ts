export interface BlogCategory {
  slug: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

export const SITE = {
  name: 'Marociasong',
  eyebrow: 'LISTEN CLOSELY',
  heroTitle: 'Listen a little closer.',
  introduction: 'Notes on listening, sound, and the small choices that make music feel personal.',
  ecosystemUrl: 'https://github.com/simoouahbiGHALINOA/HYPERSCALE-ecosystem',
};

export const CATEGORIES: BlogCategory[] = [
  { slug: 'listening-room', title: 'The listening room', description: 'Ways to pay closer attention to music, from a first listen to a song that keeps unfolding.' },
];

export const ARTICLES: BlogArticle[] = [
  {
    slug: 'a-listening-ritual-without-a-perfect-playlist',
    title: 'A listening ritual without a perfect playlist',
    summary: 'A low-pressure approach to choosing music, making space for it, and noticing what changes from one listen to the next.',
    category: 'listening-room',
    publishedAt: '2026-11-30',
    readMinutes: 4,
    tags: ['music', 'listening', 'creative practice'],
    sections: [
      {
        heading: 'Begin with a feeling, not a genre',
        paragraphs: [
          'A playlist can be useful, but it is not the only way to decide what to hear. Start with a simple prompt: do you want energy, quiet, focus, or a change of mood? The answer can be vague. Its purpose is to make the first choice easier, not to sort every song into a permanent category.',
          'Choose one track and give it your attention for a few minutes. Notice the opening sound, the space between the beats, and the moment when another instrument or voice enters. Small observations make listening active without turning it into homework.',
        ],
      },
      {
        heading: 'Let the second listen have a different job',
        paragraphs: [
          'On a second pass, listen for a different layer: rhythm, texture, lyrics, silence, or the way the ending resolves. A song that felt familiar can reveal a new detail when you change the question you bring to it.',
          'If you are creating a mix, place tracks together because of a transition you enjoy rather than because they share a label. A change in tempo, timbre, or mood can be the point. Keep the sequence short enough that you can listen to it from start to finish.',
        ],
      },
      {
        heading: 'Keep notes that leave room for surprise',
        paragraphs: [
          'A listening note can be one sentence: “the bass arrives late,” “the chorus feels brighter,” or “this is a good track for a quiet walk.” Concrete observations are more useful than trying to write a review that sounds definitive.',
          'The goal is not to prove that a song is good. It is to make a little room for the experience of hearing it. Let the next listen change your mind.',
        ],
      },
    ],
  },
];
