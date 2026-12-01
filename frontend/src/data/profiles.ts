export interface PublicProfile {
  id: 'github' | 'linkedin' | 'telegram' | 'instagram';
  label: string;
  handle: string;
  url: string;
}

/**
 * Owner-approved public contact destinations (T2 Content Inventory).
 * Personal email, phone, and private identifiers are intentionally excluded.
 */
export const PUBLIC_PROFILES: readonly PublicProfile[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'Code-stlr',
    url: 'https://github.com/Code-stlr',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'ehsan-bali',
    url: 'https://www.linkedin.com/in/ehsan-bali-ab0b4b349/',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@DXYIN',
    url: 'https://t.me/DXYIN',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@its.ehsan__',
    url: 'https://www.instagram.com/its.ehsan__/',
  },
] as const;
