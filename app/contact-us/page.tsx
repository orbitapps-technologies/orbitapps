import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/legal/LegalPage";

export const metadata: Metadata = legalMetadata("contact-us");

export default function Page() {
  return <LegalPage slug="contact-us" />;
}
