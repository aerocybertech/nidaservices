import Link from "next/link";
import type { Appeal } from "@/lib/content";

export function AppealCard({ appeal }: { appeal: Appeal }) {
  return (
    <article className="appeal-card">
      <div className="appeal-media">
        <img className="appeal-photo" src={appeal.image} alt="" />
        <div className="motif" data-motif={appeal.slug}>
          <span>{appeal.kicker}</span>
        </div>
      </div>
      <div className="card-body">
        <h3>{appeal.title}</h3>
        <p>{appeal.summary}</p>
        <div className="card-actions">
          <Link className="text-link" href={`/appeals/${appeal.slug}`}>
            Read the appeal
          </Link>
          <Link
            className="btn btn-primary btn-small"
            href={`/donate?appeal=${appeal.slug}`}
          >
            Donate
          </Link>
        </div>
      </div>
    </article>
  );
}
