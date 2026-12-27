import type { Metadata } from "next";
import Link from "next/link";
import { AppealCard } from "@/components/appeal-card";
import { BankDetails } from "@/components/bank-details";
import { appeals, charity, gallery, places, principles } from "@/lib/content";
import { socialMetadata } from "@/lib/seo";

const description =
  "NIDA Community Services UK is a volunteer-run charity (1187310) working in Harrow and Sri Lanka, with a 100% donation policy.";

export const metadata: Metadata = {
  title: { absolute: "NIDA CS UK" },
  description,
  alternates: { canonical: "https://nidaservices.org.uk/" },
  ...socialMetadata({
    title: "NIDA CS UK",
    description,
    path: "/",
  }),
};

const facts = [
  { value: "100%", label: "Donation policy" },
  { value: String(charity.founded), label: "Year established" },
  { value: "Harrow", label: "Local work in the UK" },
  { value: "Gift Aid", label: "Eligible through HMRC" },
];

export default function HomePage() {
  return (
    <>
      <div className="hero-wrap">
        <div className="hero-photo" aria-hidden="true">
          <img src="/media/gallery-1.webp" alt="" />
        </div>
        <div className="wrap hero">
          <div className="hero-copy">
            <p className="eyebrow">UK registered charity {charity.number}</p>
            <h1>{charity.tagline}</h1>
            <p className="lede">
              NIDA Community Services UK was founded in {charity.founded} to
              alleviate poverty and foster hope. The work is in Harrow and in
              Sri Lanka, and it is carried by volunteers.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/donate">
                Donate
              </Link>
              <Link className="btn btn-ghost" href="/appeals">
                Our appeals
              </Link>
              <Link className="text-link hero-text-link" href="/zakat">
                Calculate zakat
              </Link>
            </div>
          </div>
          <aside className="hero-panel">
            <img className="hero-panel-photo" src="/media/gallery-1.webp" alt="" />
            <div className="hero-panel-copy">
              <p className="hero-panel-kicker">100% donation policy</p>
              <p className="hero-panel-title">The Golden Thread traces every contribution.</p>
              <ul>
                <li>Volunteer trustees, committee, and staff</li>
                <li>Reporting to the Charity Commission</li>
                <li>Gift Aid from HMRC</li>
                <li>Named projects, from Ramadan to medical care</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <section className="section facts-section">
        <div className="wrap facts-grid">
          {facts.map((fact) => (
            <article className="fact" key={fact.label}>
              <strong>{fact.value}</strong>
              <p>{fact.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">About us</p>
            <h2>Two places. One commitment to self-sufficiency.</h2>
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
          <p className="section-link">
            <Link className="text-link" href="/about">
              Read more about the charity
            </Link>
          </p>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">In pictures</p>
            <h2>Scenes from the current NIDA CS UK site.</h2>
          </div>
          <div className="gallery">
            {gallery.map((photo) => (
              <img key={photo.src} src={photo.src} alt={photo.alt} />
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Our appeals</p>
            <h2>Choose the project your gift should reach.</h2>
            <p>
              Each appeal is a named project. Put that name in the payment
              reference so the Golden Thread can trace it.
            </p>
          </div>
          <div className="appeal-grid">
            {appeals.map((appeal) => (
              <AppealCard key={appeal.slug} appeal={appeal} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How the charity holds money</p>
            <h2>Transparency is part of the founding idea.</h2>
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
        <div className="wrap layout-split">
          <BankDetails />
          <div className="zakat-promo">
            <p className="eyebrow">Zakat</p>
            <h2>Work out what you owe, then give it to a named appeal.</h2>
            <p>
              The calculator uses the gold and silver nisab values published by
              NIDA CS UK on {charity.nisab.asOf}. Zakat is 2.5% once your net
              wealth reaches the nisab you choose.
            </p>
            <Link className="btn btn-primary" href="/zakat">
              Open the calculator
            </Link>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="wrap closing-inner">
          <h2>{charity.tagline}</h2>
          <p>Help build brighter futures for those in need.</p>
          <Link className="btn btn-primary" href="/donate">
            Donate now
          </Link>
        </div>
      </section>
    </>
  );
}
