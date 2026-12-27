import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { charity } from "@/lib/content";
import { socialMetadata } from "@/lib/seo";

const description = `Email ${charity.email}. NIDA Community Services UK, registered charity ${charity.number}.`;

export const metadata: Metadata = {
  title: "Contact Us",
  alternates: { canonical: "/contact" },
  description,
  ...socialMetadata({
    title: "Contact Us – NIDA CS UK",
    description,
    path: "/contact",
  }),
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title="How to reach us."
        lede="Write to the charity by email. The published address is the United Kingdom."
        image="/media/gallery-6.webp"
      />
      <section className="section">
        <div className="wrap layout-split">
          <ContactForm />
          <aside className="panel">
            <p className="eyebrow">Direct contact</p>
            <h2>NIDA CS UK</h2>
            <dl className="summary-list">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${charity.email}`}>{charity.email}</a>
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{charity.address}</dd>
              </div>
              <div>
                <dt>Charity number</dt>
                <dd>{charity.number}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
