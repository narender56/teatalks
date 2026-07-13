import { InfoPage, legalPages, pageMetadata } from '../legal-content';

export const metadata = pageMetadata(
  legalPages.refund.title,
  legalPages.refund.description,
);

export default function RefundPolicyPage() {
  return <InfoPage page={legalPages.refund} />;
}
