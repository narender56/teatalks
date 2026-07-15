const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL ?? 'http://localhost:3000';

export const siteUrl = configuredUrl.replace(/\/$/, '');

export const siteConfig = {
  name: 'TeaTalks',
  url: siteUrl,
  description:
    'TeaTalks is a street-level attention network that turns branded tea cups into measurable hyperlocal campaigns for brands, films, apps, and events.',
  founder: {
    name: 'Naren',
  },
  contact: {
    email: 'narenderv7@gmail.com',
    phoneDisplay: '+91 8142742972',
    whatsappE164: '+918142742972',
    location: 'India, launching with street-level partner clusters',
  },
};
