import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppealCard } from "@/components/appeal-card";
import { BankDetails } from "@/components/bank-details";
import { appeals, getAppeal } from "@/lib/content";
import { socialMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return appeals.map((appeal) => ({ slug: appeal.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const appeal = getAppeal(slug);
  if (!appeal) return { title: "Appeal" };
  return {
    title: appeal.title,
    description: appeal.summary,
    alternates: { canonical: `/appeals/${appeal.slug}` },
    ...socialMetadata({
      title: `${appeal.title} – NIDA CS UK`,
      description: appeal.summary,
      path: `/appeals/${appeal.slug}`,
      image: appeal.image,
      imageAlt: appeal.title,
    }),
  };
}

export default async function AppealPage({ params }: Props) {
  const { slug } = await params;
  const appeal = getAppeal(slug);
  if (!appeal) notFound();

  const others = appeals.filter((item) => item.slug !== appeal.slug).slice(0, 3);

  return (
    <>
      <header className="page-header">
        <div className="wrap">
          <div className="page-header-copy">
            <p className="eyebrow">{appeal.kicker}</p>
            <h1>{appeal.title}</h1>
            <p className="lede">{appeal.summary}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href={`/donate?appeal=${appeal.slug}`}>
                Donate to this appeal
              </Link>
              <Link className="btn btn-ghost" href="/appeals">
                All appeals
              </Link>
            </div>
          </div>
          <img className="page-header-photo" src={appeal.image} alt="" />
        </div>
      </header>
      <section className="section">
        <div className="wrap layout-split">
          <div className="prose">
            {appeal.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              NIDA CS UK operates a 100% donation policy. Trustees, committee
              members, and volunteers give their time, and the charity reports
              to the Charity Commission.
            </p>
          </div>
          <BankDetails reference={appeal.reference} />
        </div>
      </section>
      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Other appeals</p>
            <h2>You can direct a gift elsewhere.</h2>
          </div>
          <div className="appeal-grid">
            {others.map((item) => (
              <AppealCard key={item.slug} appeal={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
