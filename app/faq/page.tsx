import { InfoPage, legalPages, pageMetadata } from '../legal-content';

export const metadata = pageMetadata(
  legalPages.faq.title,
  legalPages.faq.description,
);

export default function FAQPage() {
  return <InfoPage page={legalPages.faq} />;
}
