import { Hero } from "@/components/sections/hero";
import { Steps } from "@/components/sections/steps";
import { CardGrid } from "@/components/sections/card-grid";
import { Notice } from "@/components/sections/notice";
import { CTA } from "@/components/sections/cta";
import { Card } from "@/components/sections/card";
import { SectionHead } from "@/components/sections/section-head";
import { CardLink } from "@/components/sections/card-link";
import { SplitSection } from "@/components/sections/split-section";
import { PromiseItem } from "@/components/sections/promise-item";
import { Actions } from "@/components/ui/actions";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SIGNUP_URL = "https://tally.so/r/q54a08";

export default function HomePage() {
  return (
    <>
      <Hero
        pillText="Now building our first vetted standby pool"
        title={
          <>
            Get vetted. Get booked. <em>Get rated.</em>
          </>
        }
        subtitle={
          <>
            Stop hunting for gigs in group chats. Varsity Gigs connects South
            African students with real, paid gigs. We are early, so join the
            standby pool and we will be in touch as gigs open.
          </>
        }
        ctaLabel="Join the standby pool"
        ctaHref={SIGNUP_URL}
        secondaryLabel="Browse example gigs"
        secondaryHref="/gigs"
        consent={
          <>
            By joining, you agree to us storing your details to match you with
            gigs (POPIA).
          </>
        }
        showLogo
      />

      <section className="section" aria-labelledby="pilot-heading">
        <div className="wrap">
          <Notice title="We are an early-stage pilot">
            Varsity Gigs is new and small. We are testing the idea with a first
            group of students and organisers, and matching people by hand. There
            are not many gigs yet, and we cannot promise work to everyone who
            signs up. We would rather tell you that now.
          </Notice>
        </div>
      </section>

      <section className="section section-mist" aria-labelledby="about-heading">
        <SplitSection>
          <div>
            <SectionHead eyebrow="About Varsity Gigs" id="about-heading" title="Gigs, but make it reliable." />
            <p>
              Varsity Gigs connects South African students with real, paid gigs:
              event and promo staffing, tutoring and freelance work. Instead of
              chasing work in scattered WhatsApp groups, students build one
              profile, get vetted, and get booked. Organisers get reliable,
              rated people they can call on, including at short notice. Every
              gig builds a track record students keep.
            </p>
            <Actions>
              <Button asChild variant="primary">
                <Link href="/about">Read our story</Link>
              </Button>
            </Actions>
          </div>
          <Steps
            eyebrow="About Varsity Gigs"
            title="Gigs, but make it reliable."
            steps={[
              {
                num: 1,
                title: "Get vetted.",
                description:
                  "Join the standby pool and get checked before you are offered gigs.",
              },
              {
                num: 2,
                title: "Get booked.",
                description:
                  "Organisers request staff. Vetted students who fit are offered the work.",
              },
              {
                num: 3,
                title: "Get rated.",
                description:
                  "After each gig, both sides give feedback and your track record grows.",
              },
            ]}
          />
        </SplitSection>
      </section>

      <section className="section" aria-labelledby="kinds-heading">
        <div className="wrap">
          <SectionHead
            eyebrow="Kinds of gigs"
            id="kinds-heading"
            title="Work that fits around varsity"
            description={
              <>
                These are the kinds of gigs we are working to bring in. Pick one
                to see examples.
              </>
            }
          />
          <CardGrid cols="3">
            <CardLink href="/gigs?category=events" aria-label="Events gigs">
              <h3>Events</h3>
              <p>Registration desks, ushering, set-up and pack-down.</p>
              <span className="more">See examples &rarr;</span>
            </CardLink>
            <CardLink href="/gigs?category=tutoring" aria-label="Tutoring gigs">
              <h3>Tutoring</h3>
              <p>
                Helping school learners or first-years with subjects you know
                well.
              </p>
              <span className="more">See examples &rarr;</span>
            </CardLink>
            <CardLink href="/gigs?category=promotions" aria-label="Promotions gigs">
              <h3>Promotions</h3>
              <p>
                Flyers, sampling and brand ambassador work on and off campus.
              </p>
              <span className="more">See examples &rarr;</span>
            </CardLink>
            <CardLink href="/gigs?category=admin" aria-label="Admin gigs">
              <h3>Admin</h3>
              <p>Data capturing, filing and front desk cover.</p>
              <span className="more">See examples &rarr;</span>
            </CardLink>
            <CardLink href="/gigs?category=creative" aria-label="Creative gigs">
              <h3>Creative</h3>
              <p>Photography, design and social media content.</p>
              <span className="more">See examples &rarr;</span>
            </CardLink>
            <CardLink href="/gigs?category=hospitality" aria-label="Hospitality gigs">
              <h3>Hospitality</h3>
              <p>Waiting, serving and helping out at functions.</p>
              <span className="more">See examples &rarr;</span>
            </CardLink>
          </CardGrid>
        </div>
      </section>

      <section
        className="section section-mist"
        aria-labelledby="expect-heading"
      >
        <div className="wrap split">
          <div>
            <SectionHead eyebrow="Straight talk" id="expect-heading" title="What to expect right now" />
            <p>
              We want you to know exactly where things stand before you sign up.
            </p>
          </div>
          <ul className="plain-list">
            <PromiseItem
              label="Gigs are limited"
              description="We are starting small, so it may take a while before something suitable comes up for you."
            />
            <PromiseItem
              label="No guarantee of work"
              description="Signing up puts you on our list. It is not a job offer."
            />
            <PromiseItem
              label="Things will change"
              description="We are still learning what works, and how the platform runs may shift as we go."
            />
            <PromiseItem
              label="Your feedback counts"
              description="Tell us what is working and what is not. That is the point of a pilot."
            />
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="org-heading">
        <div className="wrap split">
          <div>
            <SectionHead eyebrow="For organisers" id="org-heading" title="Need a few reliable students?" />
            <p>
              If you run events, a small business or a campus society and need
              short-term help, we would like to hear from you. During the pilot
              we work with a small number of organisers and help with matching
              ourselves.
            </p>
            <Actions>
              <Button asChild variant="outline">
                <Link href="/organisers">How it works for organisers</Link>
              </Button>
            </Actions>
          </div>
          <Card>
            <h3>What we are looking for</h3>
            <p>
              Short, clearly described gigs with fair pay and safe working
              conditions. If that sounds like what you offer, you are who we
              want to pilot with.
            </p>
          </Card>
        </div>
      </section>

      <CTA
        title="Join the standby pool"
        subtitle="Free for students. Fill in the form and a vetting step follows."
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
