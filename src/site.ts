export const name = 'Warren Lee';
export const alternateName = 'Hyper';
export const email = 'warren@hyperdx.io';
export const description =
  'Warren Lee (Hyper), software engineer at ClickHouse on the ClickStack / HyperDX observability team.';
export const role =
  'Software engineer at ClickHouse, on the ClickStack / HyperDX observability team.';

export const links = [
  { label: 'GitHub', href: 'https://github.com/wrn14897' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/warren-jonhow-lee-7b91b3187/' },
  { label: 'Email', href: `mailto:${email}` },
];

export function personJsonLd(url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    alternateName,
    url,
    email: `mailto:${email}`,
    jobTitle: 'Software engineer',
    worksFor: {
      '@type': 'Organization',
      name: 'ClickHouse',
      url: 'https://clickhouse.com',
    },
    sameAs: links.filter((link) => link.href.startsWith('https://')).map((link) => link.href),
  };
}
