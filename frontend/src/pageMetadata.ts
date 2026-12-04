import type { SiteDictionary } from './i18n/types';
import type { Page } from './routes';

export function getPageMetadata(dictionary: SiteDictionary, page: Page) {
  if (page === 'contact') return dictionary.contact.meta;
  if (page === 'notFound') {
    return {
      title: `404 · ${dictionary.notFound.title} | ${dictionary.hero.name}`,
      description: dictionary.notFound.description,
    };
  }
  return dictionary.meta;
}
