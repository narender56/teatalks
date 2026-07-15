/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from './site-config';

type PageSection = {
  title: string;
  body: string | string[];
};

export const legalPages = {
  faq: {
    title: 'FAQ',
    description: 'Common questions about TeaTalks cup advertising campaigns.',
    eyebrow: 'Questions',
    intro:
      'Short answers for advertisers, agencies, event teams, and local businesses considering a TeaTalks pilot.',
    sections: [
      {
        title: 'Who decides what gets printed?',
        body: 'The advertiser decides the final cup creative. Campaigns can print a logo, product artwork, offer text, coupon code, short URL, phone number, movie artwork, app message, or any approved brand creative.',
      },
      {
        title: 'Who provides the design?',
        body: 'Advertisers can provide final artwork, or TeaTalks can help adapt the creative into a cup-ready layout. Final campaign creative is approved before printing.',
      },
      {
        title: 'Can we choose exact areas or shops?',
        body: 'Campaigns are planned by city area and partner cluster. Exact participation depends on partner availability, daily cup volume, logistics, and campaign duration.',
      },
      {
        title: 'How is performance measured?',
        body: 'Measurement depends on the campaign. TeaTalks can support proof photos, estimated cup distribution, coupon redemptions, WhatsApp clicks, short URLs, or other agreed campaign signals.',
      },
      {
        title: 'Do you publish pricing?',
        body: 'Pricing is quote-based because cup size, quantity, print finish, delivery area, duration, and tracking needs change the campaign cost.',
      },
      {
        title: 'Can this work beyond tea cups?',
        body: 'Yes. The same concept can extend to paper cups for coffee, juice, water, events, offices, weddings, and other high-frequency serving moments.',
      },
      {
        title: 'Is this more environment-friendly than other offline ads?',
        body: 'TeaTalks is designed to use paper cup moments that already exist in daily partner service. It can reduce the need for extra flyer drops or fuel-heavy roaming promotion, while still depending on responsible cup sourcing and local waste handling.',
      },
    ],
  },
  howItWorks: {
    title: 'How It Works',
    description: 'How TeaTalks plans and runs street-level cup advertising campaigns.',
    eyebrow: 'Campaign flow',
    intro:
      'TeaTalks keeps pilots simple: pick an audience, prepare the cup creative, distribute through partner clusters, and collect campaign proof.',
    sections: [
      {
        title: '1. Choose the campaign goal',
        body: 'Start with the objective: awareness, app installs, movie buzz, store visits, coupon redemptions, event registration, or local presence.',
      },
      {
        title: '2. Select audience and area',
        body: 'Choose the street cluster, office area, college zone, event area, or neighborhood where the campaign should appear.',
      },
      {
        title: '3. Prepare the cup creative',
        body: 'Print-ready creative can include logo, artwork, offer, short URL, coupon, WhatsApp number, movie line, app message, or a simple brand statement. The advertiser chooses what gets printed.',
      },
      {
        title: '4. Distribute through partners',
        body: 'TeaTalks coordinates with participating partners and tracks the planned cup quantity and distribution window.',
      },
      {
        title: '5. Share campaign proof',
        body: 'Depending on the plan, TeaTalks can share placement photos, distribution estimates, redemption data, short-link data, or campaign learnings.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'Privacy information for TeaTalks enquiries and campaign communications.',
    eyebrow: 'Privacy',
    intro:
      'This policy explains how TeaTalks handles information shared through email, WhatsApp, calls, forms, and campaign conversations.',
    sections: [
      {
        title: 'Information we collect',
        body: [
          'Contact details such as name, email, phone number, company name, and WhatsApp messages.',
          'Campaign details such as preferred area, quantity, budget range, creative files, campaign goals, and dates.',
          'Basic website analytics may be used if analytics tools are added later.',
        ],
      },
      {
        title: 'How we use information',
        body: [
          'To respond to enquiries and prepare campaign proposals.',
          'To coordinate printing, partner distribution, reporting, and support.',
          'To maintain records of campaign communication and operational decisions.',
        ],
      },
      {
        title: 'Sharing',
        body: 'TeaTalks may share necessary campaign information with printers, campaign partners, logistics partners, or service providers only to operate the requested campaign. TeaTalks does not sell personal contact information.',
      },
      {
        title: 'Retention',
        body: 'Campaign and contact information may be retained for business records, follow-up, dispute handling, and legal compliance unless deletion is requested and retention is no longer required.',
      },
      {
        title: 'Contact',
        body: `Privacy questions can be sent to ${siteConfig.contact.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms',
    description: 'General terms for TeaTalks campaign enquiries and services.',
    eyebrow: 'Legal',
    intro:
      'These terms are a practical starting point for TeaTalks campaign conversations. A campaign may also have a separate written quote, invoice, or agreement.',
    sections: [
      {
        title: 'Campaign approval',
        body: 'Advertisers are responsible for approving final campaign creative, claims, URLs, offers, and legal permissions before printing begins.',
      },
      {
        title: 'Content standards',
        body: 'TeaTalks may reject or request changes to misleading, illegal, unsafe, hateful, adult, infringing, or otherwise inappropriate campaign material.',
      },
      {
        title: 'Availability',
        body: 'Partner participation, exact locations, and distribution timelines depend on operational availability, weather, supply, local restrictions, and partner cooperation.',
      },
      {
        title: 'Measurement',
        body: 'Distribution estimates, photos, link visits, and coupon redemptions are campaign indicators, not guaranteed sales, installs, footfall, or revenue.',
      },
      {
        title: 'Intellectual property',
        body: 'Advertisers must have rights to all logos, artwork, copy, images, and campaign materials they provide. TeaTalks retains rights to its brand, layouts, processes, and site content.',
      },
      {
        title: 'Liability',
        body: 'TeaTalks provides campaign services on a best-effort operational basis. Specific remedies, credits, or refunds should be agreed in writing before campaign launch.',
      },
    ],
  },
  refund: {
    title: 'Refund Policy',
    description: 'Refund and cancellation guidance for TeaTalks campaign bookings.',
    eyebrow: 'Policy',
    intro:
      'Because cup campaigns involve printing and partner coordination, refund terms depend on campaign stage and committed costs.',
    sections: [
      {
        title: 'Before printing starts',
        body: 'If cancellation happens before printing or partner commitments begin, TeaTalks may refund eligible amounts after deducting design, planning, payment, and administrative costs already incurred.',
      },
      {
        title: 'After printing starts',
        body: 'Once printing, procurement, or partner distribution commitments begin, refunds may be limited or unavailable because campaign costs are already committed.',
      },
      {
        title: 'Campaign changes',
        body: 'Changes to artwork, date, area, quantity, cup size, or message may affect pricing and timelines. Any additional cost should be approved before work continues.',
      },
      {
        title: 'Service issues',
        body: 'If TeaTalks cannot run an agreed campaign because of an operational issue within its control, TeaTalks may offer a revised schedule, replacement distribution, campaign credit, or partial refund depending on the situation.',
      },
      {
        title: 'Contact',
        body: `Refund or cancellation questions can be sent to ${siteConfig.contact.email}.`,
      },
    ],
  },
} satisfies Record<
  string,
  {
    title: string;
    description: string;
    eyebrow: string;
    intro: string;
    sections: PageSection[];
  }
>;

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
  };
}

export function InfoPage({
  page,
}: {
  page: (typeof legalPages)[keyof typeof legalPages];
}) {
  return (
    <main className="info-page">
      <header className="info-hero">
        <Link className="brand info-brand" href="/">
          <img src="/teatalks-logo.svg" alt="" width={42} height={42} />
          <span>TeaTalks</span>
        </Link>
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </header>

      <section className="info-sections">
        {page.sections.map((section) => (
          <article className="info-card" key={section.title}>
            <h2>{section.title}</h2>
            {Array.isArray(section.body) ? (
              <ul>
                {section.body.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>{section.body}</p>
            )}
          </article>
        ))}
      </section>

      <footer className="info-footer">
        <Link href="/">Back to TeaTalks</Link>
        <span>© {new Date().getFullYear()} TeaTalks. All rights reserved.</span>
      </footer>
    </main>
  );
}
