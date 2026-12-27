import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ZakatCalculator } from "@/components/zakat-calculator";
import { charity } from "@/lib/content";
import { formatGbp } from "@/lib/format";

export const metadata: Metadata = {
  title: "Zakat calculator",
  alternates: { canonical: "/zakat" },
  description:
    "Calculate zakat with the gold and silver nisab values published by NIDA CS UK.",
};

export default function ZakatPage() {
  return (
    <>
      <PageHeader
        eyebrow="Zakat calculator"
        title="See whether zakat is due, and how much."
        lede={`Gold nisab ${charity.nisab.goldGrams} = ${formatGbp(charity.nisab.goldGbp)}. Silver nisab ${charity.nisab.silverGrams} = ${formatGbp(charity.nisab.silverGbp)}. Published ${charity.nisab.asOf}.`}
        image="/media/gallery-5.webp"
      />
      <section className="section">
        <div className="wrap">
          <ZakatCalculator />
        </div>
      </section>
    </>
  );
}
