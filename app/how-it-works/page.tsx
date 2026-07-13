import { InfoPage, legalPages, pageMetadata } from '../legal-content';

export const metadata = pageMetadata(
  legalPages.howItWorks.title,
  legalPages.howItWorks.description,
);

export default function HowItWorksPage() {
  return <InfoPage page={legalPages.howItWorks} />;
}
