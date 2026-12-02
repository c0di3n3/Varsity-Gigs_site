import Link from "next/link";
import Image from "next/image";
import { SIGNUP_URL } from "@/data/navigation";
import { CATEGORY_LABELS } from "@/data/gigs";
import type { Gig } from "@/types";

interface GigCardProps {
  gig: Gig;
}

export function GigCard({ gig }: GigCardProps) {
  const categoryLabel = CATEGORY_LABELS[gig.category] || gig.category;

  return (
    <article className="card gig-card">
      <div className="gig-tags">
        <span className="tag tag-category">{categoryLabel}</span>
        <span className="tag tag-example">Example gig</span>
      </div>
      <h3>{gig.title}</h3>
      <p>{gig.description}</p>
      <ul className="gig-meta">
        <li>
          <strong>Where:</strong> {gig.where}
        </li>
        <li>
          <strong>Time:</strong> {gig.time}
        </li>
      </ul>
      <Link
        href={SIGNUP_URL}
        target="_blank"
        rel="noopener"
        className="btn btn-outline btn-small"
      >
        Sign up for gigs like this
      </Link>
    </article>
  );
}