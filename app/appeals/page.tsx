import type { Metadata } from "next";
import { AppealCard } from "@/components/appeal-card";
import { PageHeader } from "@/components/page-header";
import { appeals } from "@/lib/content";
import { socialMetadata } from "@/lib/seo";

const description =
  "Ramadan, self-employment, homes, renovation, medical support, and loan settlement aid.";

export const metadata: Metadata = {
  title: "Appeals",
  alternates: { canonical: "/appeals" },
  description,
  ...socialMetadata({
    title: "Appeals – NIDA CS UK",
    description,
    path: "/appeals",
  }),
};

export default function AppealsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our appeals"
        title="Six ways to direct a gift."
        lede="Every appeal on this page is published by NIDA CS UK. Choose one, then use its name as the reference on your bank transfer."
        image="/media/appeal-home.png"
      />
      <section className="section">
        <div className="wrap appeal-grid">
          {appeals.map((appeal) => (
            <AppealCard key={appeal.slug} appeal={appeal} />
          ))}
        </div>
      </section>
    </>
  );
}
