/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';
import { CoverageMap } from './components/CoverageMap';
import { siteConfig } from './site-config';

const metrics = [
  { value: '100+', label: 'partners ready for campaigns' },
  { value: '100K', label: 'impressions holding your product' },
  { value: '10 days', label: 'simple campaign program' },
];

const campaignSamples = [
  {
    brand: 'Bandi',
    tagline: 'Bike, auto, and car taxi rides',
    offer: 'First ride offer',
    url: 'mybandi.in',
    logo: '/bandi.png',
    qr: '/qr-bandi.svg',
    tone: 'bandi',
    qrLabel: 'Custom print',
  },
  {
    brand: 'Stories',
    tagline: 'A follower-free social media app',
    offer: 'Join the conversation',
    url: 'mystories.lol',
    logo: '/stories.png',
    qr: '/qr-stories.svg',
    tone: 'stories',
    qrLabel: 'Custom print',
  },
  {
    brand: 'TeaTalks',
    tagline: 'Street-level attention network',
    offer: 'Scan for campaign pricing',
    url: 'teatalks.co',
    logo: '/teatalks-logo.svg',
    qr: '/qr-teatalks.svg',
    tone: 'teatalks',
    qrLabel: 'Custom print',
  },
];

const carouselSamples = [...campaignSamples, ...campaignSamples];

const whyItWorks = [
  {
    title: 'Daily habit, not a scroll',
    body: "Paper cups sit in the customer's hand during a natural pause. That moment is calmer, more social, and easier to remember than another skipped feed ad.",
  },
  {
    title: 'Hyperlocal by design',
    body: 'Launch around colleges, offices, cinemas, tech parks, events, or high-street partner clusters without buying the whole city.',
  },
  {
    title: 'Proof you can photograph',
    body: 'Every campaign creates visible street presence: printed paper cups, shop placements, campaign photos, coupon redemptions, short URL visits, or other agreed proof.',
  },
  {
    title: 'Lower-waste local reach',
    body: 'TeaTalks uses a cup moment that is already happening. Instead of adding fuel-heavy roaming ads or piles of disposable flyers, the message lives on paper cups partners already serve from.',
  },
];

const campaignTypes = [
  'Movie releases',
  'App installs',
  'Food & beverage launches',
  'Local stores',
  'Events & concerts',
  'Colleges & coaching centers',
  'Real estate launches',
  'Political outreach',
];

const testimonials = [
  {
    quote:
      'Customers usually hold the cup for five to ten minutes. If the design has a clean offer or strong artwork, they notice it without anyone forcing a pitch.',
    name: 'Tea stall owner',
    role: 'Office street cluster',
  },
  {
    quote:
      'For app launches, this is cleaner than flyers. The cup already has attention, and the brand can choose a short URL, coupon, phone number, or any response path.',
    name: 'Growth marketer',
    role: 'Mobility app launch',
  },
  {
    quote:
      'A movie poster on a cup feels natural near colleges and evening tea points. People ask each other what it is, which is exactly the point.',
    name: 'Local promoter',
    role: 'Film release campaign',
  },
  {
    quote:
      'We can run one neighborhood first, see scans and photos, then decide whether to expand. That makes it easier to approve than a big media buy.',
    name: 'Founder',
    role: 'Consumer startup',
  },
  {
    quote:
      'The partner gets a useful cup supply, the brand gets daily visibility, and customers get a coupon they can act on immediately.',
    name: 'Retail marketer',
    role: 'New store opening',
  },
  {
    quote:
      'The best part is the physical proof. We can see the cups at stalls, capture photos, and understand what message worked in the exact campaign area.',
    name: 'Campaign manager',
    role: 'Hyperlocal activation',
  },
];

const testimonialLoop = [...testimonials, ...testimonials];

const processSteps = [
  'Choose city area, audience, and cup quantity',
  'Approve the print-ready creative: logo, artwork, offer, coupon, short URL, phone number, or plain brand message',
  'Distribute through matched partner clusters',
  'Track photos, scans, redemptions, and next-campaign learning',
];

const legalLinks = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/faq', label: 'FAQ' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms' },
  { href: '/refund-policy', label: 'Refund Policy' },
];

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section-shell">
      <div className="section-heading">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ButtonLink({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <a className={`button button-${variant}`} href={href}>
      {children}
      <span aria-hidden="true">-&gt;</span>
    </a>
  );
}

function CupVisual() {
  return (
    <div className="cup-stage" aria-label="Branded tea cup ad carousel">
      <div className="carousel-header">
        <span>Live cup ad samples</span>
        <strong>Advertiser chooses the print</strong>
      </div>
      <div className="cup-carousel">
        <div className="cup-track">
          {carouselSamples.map((campaign, index) => (
          <article
            className={`campaign-slide campaign-${campaign.tone}`}
            id={index < campaignSamples.length ? `sample-${index + 1}` : undefined}
            key={`${campaign.brand}-${index}`}
          >
            <CupAd campaign={campaign} />
            <div className="campaign-copy">
              <span>{campaign.offer}</span>
              <h3>{campaign.brand}</h3>
              <p>{campaign.tagline}</p>
              <small>{campaign.url}</small>
            </div>
          </article>
          ))}
        </div>
      </div>
      <div className="carousel-dots" aria-label="Campaign samples">
        {campaignSamples.map((campaign, index) => (
          <a href={`#sample-${index + 1}`} key={campaign.brand}>
            <span className="sr-only">{campaign.brand}</span>
          </a>
        ))}
      </div>
      <div className="reach-panel">
        <span>Sample pilot</span>
        <strong>100K impressions</strong>
        <p>across a focused 10 day partner program</p>
      </div>
    </div>
  );
}

function CupAd({ campaign }: { campaign: (typeof campaignSamples)[number] }) {
  return (
    <div className="real-cup" aria-label={`${campaign.brand} printed cup ad`}>
      <div className="cup-shadow" />
      <div className="cup-lip" />
      <div className="cup-rim" />
      <div className="real-cup-body">
        <div className="cup-sleeve" />
        <div className="brand-lockup">
          <img
            src={campaign.logo}
            alt={`${campaign.brand} logo`}
            width={76}
            height={76}
          />
          <strong>{campaign.brand}</strong>
        </div>
        <p>{campaign.offer}</p>
        <div className="cup-qr-row">
          <img
            className="qr-image"
            src={campaign.qr}
            alt={`${campaign.brand} campaign QR code`}
            width={72}
            height={72}
          />
          <span>{campaign.qrLabel}</span>
        </div>
        <small>{campaign.url}</small>
      </div>
    </div>
  );
}

function TestimonialScroller() {
  return (
    <div className="testimonial-marquee" aria-label="Street testimonials">
      <div className="testimonial-track">
        {testimonialLoop.map((testimonial, index) => (
          <article className="testimonial-card" key={`${testimonial.name}-${index}`}>
            <p>&ldquo;{testimonial.quote}&rdquo;</p>
            <div>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function MathCard() {
  return (
    <div className="math-card">
      <div>
        <span>Simple campaign math</span>
        <strong>100K impressions</strong>
      </div>
      <dl>
        <div>
          <dt>100 partners</dt>
          <dd>Each partner serves at least 100 branded cups daily.</dd>
        </div>
        <div>
          <dt>10,000 daily impressions</dt>
          <dd>100 partners × 100 cups = 10,000 product-in-hand moments.</dd>
        </div>
        <div>
          <dt>10 day program</dt>
          <dd>That becomes 100,000 impressions holding your product.</dd>
        </div>
      </dl>
      <p>
        Example: 100 partners × 100 branded paper cups per day × 10 days =
        100,000 impressions. That is 100K moments where your product is in
        someone&apos;s hand, not just passing through a feed.
      </p>
    </div>
  );
}

export default function Home() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappE164.replace('+', '')}`;
  const mailHref = `mailto:${siteConfig.contact.email}?subject=TeaTalks campaign enquiry`;

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="TeaTalks home">
          <img src="/teatalks-logo.svg" alt="" width={42} height={42} />
          <span>TeaTalks</span>
        </a>
        <div className="nav-links">
          <a href="#proof">Proof</a>
          <a href="#math">Math</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Street-level attention network</p>
          <h1>Put your brand in their hands.</h1>
          <p className="hero-lede">
            TeaTalks turns everyday paper cups into premium, hyperlocal media
            for brands, films, apps, launches, and events. Your logo, artwork,
            offer, coupon, URL, or brand message travels straight into
            people&apos;s hands.
          </p>
          <div className="hero-actions">
            <ButtonLink href={whatsappHref}>Plan a campaign</ButtonLink>
            <ButtonLink href="#math" variant="secondary">
              See the math
            </ButtonLink>
          </div>
          <div className="metric-row">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
        <CupVisual />
      </section>

      <Section
        id="proof"
        eyebrow="Why it lands"
        title="A media surface people actually hold."
      >
        <div className="reason-grid">
          {whyItWorks.map((item) => (
            <article className="feature-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Campaign fit"
        title="Built for launches that need local buzz."
      >
        <div className="use-case-grid">
          {campaignTypes.map((type) => (
            <span key={type}>{type}</span>
          ))}
        </div>
      </Section>

      <Section
        id="math"
        eyebrow="Simple planning"
        title="Simple math buyers understand."
      >
        <div className="math-layout">
          <MathCard />
          <div className="trust-card">
            <p className="eyebrow">Why trust it</p>
            <h3>Small pilot first. Visible proof fast.</h3>
            <p>
              TeaTalks does not need a giant first buy. Brands can test one
              neighborhood, collect real-world proof, then repeat the winning
              cup design, offer, and partner mix.
            </p>
            <ul>
              {processSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Coverage heat map"
        title="Show buyers where the network is hot."
      >
        <CoverageMap />
      </Section>

      <Section eyebrow="Testimonials" title="Early signals from the street.">
        <TestimonialScroller />
      </Section>

      <section className="pricing-band">
        <div>
          <p className="eyebrow">Pricing</p>
          <h2>Talk to us for campaign pricing.</h2>
          <p>
            Pricing depends on city, quantity, cup size, print finish, partner
            cluster, duration, print creative, and whether the campaign needs
            tracking, couponing, or only brand visibility.
          </p>
        </div>
        <ButtonLink href={whatsappHref}>Ask for a quote</ButtonLink>
      </section>

      <footer id="contact" className="contact-footer">
        <div>
          <p className="eyebrow">Contact us</p>
          <h2>Bring TeaTalks to your next launch.</h2>
          <p>
            Founder: {siteConfig.founder.name}. WhatsApp is available for quick
            campaign conversations.
          </p>
        </div>
        <div className="contact-card">
          <a href={mailHref}>{siteConfig.contact.email}</a>
          <a href={whatsappHref}>{siteConfig.contact.phoneDisplay}</a>
          <span>{siteConfig.contact.location}</span>
        </div>
        <div className="footer-legal">
          <p>© {new Date().getFullYear()} TeaTalks. All rights reserved.</p>
          <nav aria-label="Legal and help links">
            {legalLinks.map((link) => (
              <a
                href={link.href}
                key={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </main>
  );
}
