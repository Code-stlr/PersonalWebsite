export const CONTACT_PATH = '/contact/';

export function getPage(pathname: string) {
  if (pathname === CONTACT_PATH || pathname === '/contact') return 'contact';
  if (pathname === '/' || pathname === '/index.html') return 'home';
  return 'notFound';
}
