import { Hero } from "@/components/sections/hero";
import { CardGrid } from "@/components/sections/card-grid";
import { Notice } from "@/components/sections/notice";
import { CTA } from "@/components/sections/cta";
import { Card } from "@/components/sections/card";
import { SectionHead } from "@/components/sections/section-head";
import { PromiseItem } from "@/components/sections/promise-item";
import { FAQItem } from "@/components/sections/faq-item";
import { SplitSection } from "@/components/sections/split-section";
import Link from "next/link";

const SIGNUP_URL = "https://tally.so/r/q54a08";

export default function AboutPage() {
  return (
    <>
      <Hero
        pillText="Now building our first vetted standby pool"
        title="Student work, done properly."
        subtitle="Varsity Gigs is a South African student work platform: get vetted, get booked, get rated."
        ctaLabel="Join the standby pool"
        ctaHref={SIGNUP_URL}
        consent={
          <>
            By joining, you agree to us storing your details to match you with
            gigs (POPIA).
          </>
        }
      />

      <section className="section" aria-labelledby="problem-heading">
        <div className="wrap">
          <SectionHead
            eyebrow="The problem"
            id="problem-heading"
            title="Student work is scattered and hard to trust"
          />
          <CardGrid cols="3">
            <Card>
              <h3>Work lives in group chats</h3>
              <p>
                Student work in South Africa is mostly found through WhatsApp
                groups, word of mouth and social media posts. It is scattered,
                unreliable and often hard to trust.
              </p>
            </Card>
            <Card>
              <h3>Students lose out</h3>
              <p>
                Good gigs get buried in group chats, and there is no way to
                prove you are reliable.
              </p>
            </Card>
            <Card>
              <h3>Organisers lose out</h3>
              <p>
                Last-minute no-shows are common, and finding people you can
                trust takes time.
              </p>
            </Card>
          </CardGrid>
        </div>
      </section>

      <section className="section section-mist" aria-labelledby="what-heading">
        <div className="wrap">
          <SectionHead
            eyebrow="What we do"
            id="what-heading"
            title="One place for reliable student gigs"
            description={
              <>
                Clearer expectations, a record of reliability, and less chasing
                for everyone.
              </>
            }
          />
          <CardGrid cols="2">
            <Card>
              <h3>For students</h3>
              <p>
                One profile in place of many group chats. Get vetted once, get
                considered for gigs, and build a rating and work history after
                each job.
              </p>
            </Card>
            <Card>
              <h3>For organisers and agencies</h3>
              <p>
                A vetted, rated standby pool, so you can fill shifts with people
                who have been checked and have shown up before.
              </p>
            </Card>
          </CardGrid>
        </div>
      </section>

      <section className="section" aria-labelledby="how-heading">
        <div className="wrap">
          <SectionHead eyebrow="How it works" id="how-heading" title="Three steps" />
          <CardGrid cols="3">
            <Card stepNum={1}>
              <h3>Get vetted.</h3>
              <p>
                Students join the standby pool and are checked before they are
                offered gigs.
              </p>
            </Card>
            <Card stepNum={2}>
              <h3>Get booked.</h3>
              <p>
                Organisers request staff. Vetted students who fit are offered
                the work.
              </p>
            </Card>
            <Card stepNum={3}>
              <h3>Get rated.</h3>
              <p>
                After each gig, both sides give feedback, and the student's
                track record grows.
              </p>
            </Card>
          </CardGrid>
        </div>
      </section>

      <section className="section section-mist" aria-labelledby="now-heading">
        <SplitSection>
          <div>
            <SectionHead eyebrow="Where we are now" id="now-heading" title="We are early, and we will say so" />
            <p>
              Varsity Gigs started with peer tutoring and freelance work and is
              now focused on event and promo staffing. We are validating demand
              with students and organisers and running small pilots before
              building the full platform. The vetted standby pool is being
              assembled now. We are not a large, established network yet.
            </p>
          </div>
          <div>
            <Notice title="Pilot results coming soon">
              We will share what we learn from our pilots here once we have
              permission to publish it.
            </Notice>
          </div>
        </SplitSection>
      </section>

      <section className="section" aria-labelledby="promises-heading">
        <div className="wrap">
          <SectionHead eyebrow="Our promises" id="promises-heading" title="What we stand by" />
          <ul className="plain-list promise-list">
            <PromiseItem
              label="Free for students"
              description="Students never pay to join or to be considered for work."
            />
            <PromiseItem
              label="Vetted, not random"
              description="People are checked before being offered gigs."
            />
            <PromiseItem
              label="Rated both ways"
              description="Reliability is recorded and rewarded."
            />
            <PromiseItem
              label="Privacy first"
              description="Student details are stored only with their consent and handled in line with POPIA."
            />
            <PromiseItem
              label="Built for South Africa"
              description="Designed around how students here actually find work, mainly WhatsApp, and around real campus life."
            />
          </ul>
        </div>
      </section>

      <section className="section section-mist" aria-labelledby="founder-heading">
        <div className="wrap">
          <SectionHead
            eyebrow="Who is behind it"
            id="founder-heading"
            title="Built by a student"
            description={
              <>
                Varsity Gigs is built by Andile, a student at the University of
                the Witwatersrand (Wits) in Johannesburg who also runs an AI
                automation agency.
              </>
            }
          />
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <div className="wrap">
          <SectionHead eyebrow="Questions" id="faq-heading" title="Frequently asked" />
          <div className="faq">
            <FAQItem
              question="Is it free for students?"
              answer="Yes. Students never pay to join or to be considered for work."
            />
            <FAQItem
              question="How does vetting work?"
              answer="You fill in the intake form to join the standby pool, and a vetting step follows. Students are checked before they are offered any gigs."
            />
            <FAQItem
              question="How do organisers book?"
              answer={
                <>
                  Organisers request staff, and vetted students who fit are offered
                  the work. See{" "}
                  <Link href="/organisers">For organisers</Link> for how this runs
                  during the pilot.
                </>
              }
            />
            <FAQItem
              question="Is my data safe?"
              answer="Your details are stored only with your consent and handled in line with POPIA. We use them to match you with gigs."
            />
          </div>
        </div>
      </section>

      <CTA
        title="Get vetted. Get booked. Get rated."
        subtitle={
          <>
            Students join the standby pool for free. Organisers can see how the
            pilot works.
          </>
        }
        ctaLabel="Join the standby pool"
        ctaHref={SIGNUP_URL}
        secondaryLabel="Request vetted staff"
        secondaryHref="/organisers"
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
