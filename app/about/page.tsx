import type { Metadata } from "next";
import { BankDetails } from "@/components/bank-details";
import { PageHeader } from "@/components/page-header";
import { charity, places, principles } from "@/lib/content";
import { socialMetadata } from "@/lib/seo";

const description =
  "NIDA Community Services UK, charity 1187310, was established in 2018. It is volunteer-run and works in Harrow and Sri Lanka.";

export const metadata: Metadata = {
  title: "About Us",
  alternates: { canonical: "/about" },
  description,
  ...socialMetadata({
    title: "About Us – NIDA CS UK",
    description,
    path: "/about",
  }),
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Alleviating poverty and fostering hope."
        lede="Established in 2018, NIDA Community Services UK, also known as NIDA Charity, is registered with the Charity Commission (No. 1187310)."
        image="/media/gallery-2.webp"
      />
      <section className="section">
        <div className="wrap prose-layout">
          <div className="prose">
            <p>
              The charity was founded with the vision of alleviating poverty and
              fostering hope. It works with vulnerable communities in Harrow, in
              the United Kingdom, and in Sri Lanka, and it describes its aim as
              sustainable pathways to self-sufficiency.
            </p>
            <p>
              The mission is twofold. Locally, it strives to uplift people
              experiencing hardship, particularly those facing homelessness,
              through essential services. Globally, it supports people and
              communities in Sri Lanka through strategic grants and collaborative
              partnerships.
            </p>
            <p>
              Financial integrity is described as paramount, built on
              transparency and accountability. The charity operates a 100%
              donation policy and uses a Golden Thread system to trace the
              impact of every contribution. It is eligible to receive Gift Aid
              from HMRC, and it reports to the Charity Commission.
            </p>
            <p>
              NIDA Community Services UK is driven by its trustees, committee
              members, and volunteers, including professionals and community
              leaders from across the UK. All staff, including the leadership,
              contribute their time and expertise voluntarily, so that resources
              stay dedicated to the mission.
            </p>
            <p>
              Moving forward, the charity describes a world where everyone has
              the opportunity to thrive. It invites people to join in building
              hope and promoting lasting change.
            </p>
          </div>
          <aside className="side-facts">
            <p className="eyebrow">At a glance</p>
            <dl>
              <div>
                <dt>Established</dt>
                <dd>{charity.founded}</dd>
              </div>
              <div>
                <dt>Charity number</dt>
                <dd>{charity.number}</dd>
              </div>
              <div>
                <dt>Regulator</dt>
                <dd>Charity Commission</dd>
              </div>
              <div>
                <dt>Gift Aid</dt>
                <dd>HMRC</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Where the work is</p>
            <h2>Harrow and Sri Lanka.</h2>
          </div>
          <div className="grid-2">
            {places.map((place) => (
              <article className="place-card" key={place.title}>
                <img className="place-photo" src={place.image} alt="" />
                <div className="place-copy">
                  <h3>{place.title}</h3>
                  <p>{place.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How money is handled</p>
            <h2>Four commitments the charity publishes.</h2>
          </div>
          <div className="grid-2 principle-grid">
            {principles.map((principle) => (
              <article key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <BankDetails />
        </div>
      </section>
    </>
  );
}
