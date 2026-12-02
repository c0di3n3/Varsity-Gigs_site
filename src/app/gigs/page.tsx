"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Hero } from "@/components/sections/hero";
import { Notice } from "@/components/sections/notice";
import { CTA } from "@/components/sections/cta";
import { GigFilters } from "@/components/gigs/gig-filters";
import { GigCard } from "@/components/gigs/gig-card";
import { GIGS, CATEGORIES, CATEGORY_LABELS } from "@/data/gigs";
import type { Gig } from "@/types";

const SIGNUP_URL = "https://tally.so/r/q54a08";

function GigsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [current, setCurrent] = useState<string>("all");
  const [shown, setShown] = useState<Gig[]>(GIGS);

  useEffect(() => {
    const fromUrl = searchParams.get("category");
    if (fromUrl && CATEGORY_LABELS[fromUrl.toLowerCase()]) {
      setCurrent(fromUrl.toLowerCase());
    } else {
      setCurrent("all");
    }
  }, [searchParams]);

  useEffect(() => {
    const filtered =
      current === "all" ? GIGS : GIGS.filter((g) => g.category === current);
    setShown(filtered);
  }, [current]);

  const handleCategoryChange = (category: string) => {
    setCurrent(category);
    const url = new URL(window.location.href);
    if (category === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }
    window.history.replaceState(null, "", url);
    router.refresh();
  };

  const noun = shown.length === 1 ? "example gig" : "example gigs";
  const countText =
    current === "all"
      ? `Showing all ${shown.length} ${noun}`
      : `Showing ${shown.length} ${noun} in ${CATEGORY_LABELS[current]}`;

  return (
    <>
      <Hero
        pillText="Early-stage pilot"
        title="Browse gigs"
        subtitle="A look at the kind of work we are lining up for students. Filter by category to see what interests you."
      />

      <section className="section" aria-labelledby="testing-heading">
        <div className="wrap">
          <Notice title="These are examples, not live listings">
            We are an early-stage pilot and do not have a public list of open
            gigs yet. The cards below show the kind of work we are aiming for.
            Real gigs go to students on our sign-up list first, with the pay,
            date and place confirmed before you commit.
          </Notice>
        </div>
      </section>

      <section className="section section-mist" aria-labelledby="gigs-heading">
        <div className="wrap">
          <h2 id="gigs-heading">Example gigs</h2>
          <GigFilters
            initialCategory={current}
            onCategoryChange={handleCategoryChange}
          />
          <p className="result-count" id="gig-count" aria-live="polite">
            {countText}
          </p>
          <div className="grid grid-3" id="gig-list">
            {shown.length === 0 ? (
              <p className="empty-state">
                No example gigs in this category yet.
              </p>
            ) : (
              shown.map((gig) => <GigCard key={gig.title} gig={gig} />)
            )}
          </div>
          <noscript>
            <p className="empty-state">
              Turn on JavaScript to see and filter the example gigs. You can
              still <a href={SIGNUP_URL}>sign up for the pilot</a>.
            </p>
          </noscript>
        </div>
      </section>

      <CTA
        title="Want to hear about real gigs?"
        subtitle="Sign up and tell us what you are keen on. We will be in touch when something suitable comes in."
        ctaLabel="Join the standby pool"
        ctaHref={SIGNUP_URL}
        consent={
          <>
            By joining, you agree to us storing your details to match you with
            gigs (POPIA).
          </>
        }
      />
    </>
  );
}

export default function GigsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GigsContent />
    </Suspense>
  );
}
