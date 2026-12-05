export const site = {
  name: 'Reddit Search',
  developer: 'Formen',
  origin: 'https://rs.formen.cc',
  // Add the verified public listing URL only after the plugin is approved.
  installUrl: '',
  // Add a verified public contact address or issue tracker URL before publication.
  contactEmail: '',
  bugReportUrl: '',
} as const;

export const navigation = [
  { label: 'Features', href: '/#features' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Support', href: '/support/' },
] as const;
