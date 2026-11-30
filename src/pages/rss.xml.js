import rss from '@astrojs/rss';
import { editions } from '../data/editions/index.js';

export function GET(context) {
  return rss({
    title: 'Margem Científica',
    description: 'Uma edição científica por dia, explicada para qualquer pessoa curiosa.',
    site: context.site,
    items: editions.map((e) => ({
      title: e.title, description: e.summary, pubDate: new Date(e.date), link: `/edicoes/${e.slug}/`,
    })),
  });
}
