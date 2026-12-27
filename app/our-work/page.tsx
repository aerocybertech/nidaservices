import type { Metadata } from "next";
import Link from "next/link";
import { AppealCard } from "@/components/appeal-card";
import { PageHeader } from "@/components/page-header";
import { appeals, audiences, charity } from "@/lib/content";
import { socialMetadata } from "@/lib/seo";

const description =
  "NIDA CS UK supports people facing homelessness in Harrow, communities in Sri Lanka, and orphans and vulnerable children.";

export const metadata: Metadata = {
  title: "Our Work",
  alternates: { canonical: "/our-work" },
  description,
  ...socialMetadata({
    title: "Our Work – NIDA CS UK",
    description,
    path: "/our-work",
    image: "/og-our-work.jpg",
    imageAlt: "Photograph from the NIDA CS UK Our Work page",
  }),
};

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Essential help at home. Grants and partnerships abroad."
        lede={`Established in ${charity.founded}, NIDA Community Services UK (charity ${charity.number}) describes a mission in Harrow and in Sri Lanka.`}
        image="/media/gallery-3.webp"
      />

      <section className="section">
        <div className="wrap prose">
          <h2>What we do</h2>
          <p>
            Locally, the charity strives to uplift people experiencing hardship,
            particularly those facing homelessness, through essential services.
            Globally, it supports people and communities in Sri Lanka through
            strategic grants and collaborative partnerships.
          </p>
          <p>
            The practical work is published as named appeals: Ramadan aid,
            self-employment, building and renovating homes, medical support, and
            loan settlement.
          </p>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Whom we support</p>
            <h2>The people the charity names.</h2>
          </div>
          <div className="grid-3">
            {audiences.map((audience) => (
              <article className="place-card" key={audience.title}>
                <div className="place-copy">
                  <h3>{audience.title}</h3>
                  <p>{audience.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Ways we help</p>
            <h2>Six appeals, each with its own reference.</h2>
            <p>
              Give to the project you want to support, and name it on the
              transfer. <Link href="/donate">Go to the donation details</Link>.
            </p>
          </div>
          <div className="appeal-grid">
            {appeals.map((appeal) => (
              <AppealCard key={appeal.slug} appeal={appeal} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
