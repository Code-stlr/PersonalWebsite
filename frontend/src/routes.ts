export const CONTACT_PATH = '/contact/';
export const INDEXABLE_PATHS = { home: '/', contact: CONTACT_PATH } as const;
export type Page = keyof typeof INDEXABLE_PATHS | 'notFound';

export function getPage(pathname: string): Page {
  if (pathname === CONTACT_PATH || pathname === '/contact') return 'contact';
  if (pathname === '/' || pathname === '/index.html') return 'home';
  return 'notFound';
}
