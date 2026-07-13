import { InfoPage, legalPages, pageMetadata } from '../legal-content';

export const metadata = pageMetadata(
  legalPages.privacy.title,
  legalPages.privacy.description,
);

export default function PrivacyPolicyPage() {
  return <InfoPage page={legalPages.privacy} />;
}
