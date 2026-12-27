import type { Metadata } from "next";
import { Suspense } from "react";
import { DonateForm } from "@/components/donate-form";
import { PageHeader } from "@/components/page-header";
import { charity } from "@/lib/content";

export const metadata: Metadata = {
  title: "Donate",
  alternates: { canonical: "/donate" },
  description:
    "Give to NIDA CS UK by bank transfer. Account name NIDA Community Services UK, HSBC, sort code 40-19-17.",
};

export default function DonatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Donate"
        title="Help build brighter futures for those in need."
        lede={`Bank transfer is the way NIDA CS UK publishes for gifts. Name the project in the reference. Charity ${charity.number}.`}
        image="/media/gallery-2.webp"
      />
      <section className="section">
        <div className="wrap">
          <Suspense fallback={<p className="hint">Loading the giving details…</p>}>
            <DonateForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
