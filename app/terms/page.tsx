import { InfoPage, legalPages, pageMetadata } from '../legal-content';

export const metadata = pageMetadata(
  legalPages.terms.title,
  legalPages.terms.description,
);

export default function TermsPage() {
  return <InfoPage page={legalPages.terms} />;
}
