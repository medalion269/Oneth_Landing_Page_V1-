import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DocumentWorkflow from "@/components/DocumentWorkflow";
import Reconciliation from "@/components/Reconciliation";
import ApprovalWorkflow from "@/components/ApprovalWorkflow";
import PortalScene from "@/components/PortalScene";
import Features from "@/components/Features";
import CapacityCheck from "@/components/CapacityCheck";
import PilotForm from "@/components/PilotForm";
import Footer from "@/components/Footer";
import ScrollManager from "@/components/ScrollManager";
import MobileTabBar from "@/components/MobileTabBar";
import { FEATURES, FIRMS_DESCRIPTION, FIRMS_PATH, FIRMS_SEARCH_TITLE, FIRMS_SHARE_TITLE, ORG_ID, SITE_URL } from "@/lib/site";

/**
 * oneth for UAE accounting firms: the home page of oneth.ai until 5 Dec 2026, kept here (docs/DECISIONS.md, L33); since
 * L45 its one ask is a demo. Its share picture is the opengraph-image.png beside this file (scripts/og-image.mjs).
 */
export const metadata: Metadata = {
  title: FIRMS_SEARCH_TITLE,
  description: FIRMS_DESCRIPTION,
  alternates: { canonical: FIRMS_PATH },
  openGraph: { title: FIRMS_SHARE_TITLE, description: FIRMS_DESCRIPTION, url: FIRMS_PATH },
  twitter: { card: "summary_large_image", title: FIRMS_SHARE_TITLE, description: FIRMS_DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}${FIRMS_PATH}#software`,
  name: "oneth",
  url: `${SITE_URL}${FIRMS_PATH}`,
  description:
    "oneth prepares the bookkeeping for accounting and bookkeeping firms in the UAE: invoices and receipts, bank reconciliation and UAE VAT, for clients on Zoho Books, Xero or TallyPrime. The firm's team reviews and approves every entry.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  featureList: FEATURES,
  audience: { "@type": "BusinessAudience", audienceType: "Accounting and bookkeeping firms in the UAE" },
  publisher: { "@id": ORG_ID },
};

export default function AccountingFirms() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <DocumentWorkflow />
        <Reconciliation />
        <ApprovalWorkflow />
        <PortalScene />
        <Features />
        <CapacityCheck />
        <PilotForm />
      </main>
      <Footer />
      <MobileTabBar />
      <ScrollManager />
    </>
  );
}
