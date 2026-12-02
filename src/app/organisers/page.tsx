import { Hero } from "@/components/sections/hero";
import { CardGrid } from "@/components/sections/card-grid";
import { Notice } from "@/components/sections/notice";
import { CTA } from "@/components/sections/cta";
import { Card } from "@/components/sections/card";
import { SectionHead } from "@/components/sections/section-head";
import { SplitSection } from "@/components/sections/split-section";
import { PromiseItem } from "@/components/sections/promise-item";
import { Pill } from "@/components/ui/pill";
import { Actions } from "@/components/ui/actions";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SIGNUP_URL = "https://tally.so/r/q54a08";

export default function OrganisersPage() {
  return (
    <>
      <Hero
        pillText="Early-stage pilot"
        title="For organisers"
        subtitle="Need a few students for an event, a busy week or a once-off job? Tell us what you need and we will try to find the right people."
        ctaLabel="Sign up as an organiser"
        ctaHref={SIGNUP_URL}
      />

      <section className="section" aria-labelledby="who-heading">
        <div className="wrap">
          <SectionHead eyebrow="Who it is for" id="who-heading" title="Anyone with short-term work for students" />
          <CardGrid cols="3">
            <Card>
              <h3>Event organisers</h3>
              <p>
                Extra hands for registration, ushering, set-up and pack-down.
              </p>
            </Card>
            <Card>
              <h3>Small businesses</h3>
              <p>
                Help with promotions, admin, content or busy trading days.
              </p>
            </Card>
            <Card>
              <h3>Campus societies and departments</h3>
              <p>
                Students for open days, functions, tutoring and once-off
                projects.
              </p>
            </Card>
          </CardGrid>
        </div>
      </section>

      <section className="section section-mist" aria-labelledby="how-heading">
        <div className="wrap">
          <SectionHead eyebrow="During the pilot" id="how-heading" title="How posting a gig works" />
          <p>
            There is no self-service dashboard yet. For now, we do the
            matching by hand.
          </p>
          <CardGrid cols="3">
            <Card stepNum={1}>
              <h3>Sign up</h3>
              <p>
                Fill in the form with who you are and the kind of help you
                need.
              </p>
            </Card>
            <Card stepNum={2}>
              <h3>We get in touch</h3>
              <p>
                We contact you to confirm the details: the work, the date, the
                place and the pay.
              </p>
            </Card>
            <Card stepNum={3}>
              <h3>We look for students</h3>
              <p>
                We share your gig with students on our list who fit, and let
                you know who is available.
              </p>
            </Card>
          </CardGrid>
        </div>
      </section>

      <section className="section" aria-labelledby="ask-heading">
        <SplitSection>
          <div>
            <SectionHead eyebrow="What we ask of you" id="ask-heading" title="Fair, clear and safe" />
            <ul className="plain-list">
              <PromiseItem
                label="Fair pay, paid on time"
                description="Agree the amount up front and pay students when you said you would."
              />
              <PromiseItem
                label="A clear description"
                description="Say what the work is, where it is, how long it takes and what students should bring or wear."
              />
              <PromiseItem
                label="Safe working conditions"
                description="Students should never be put at risk, and should have someone to report to on the day."
              />
              <PromiseItem
                label="Respect for study time"
                description="Stick to the agreed hours. Students have lectures and tests to get to."
              />
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="What we cannot promise yet" title="Where the pilot stands" />
            <ul className="plain-list">
              <PromiseItem
                label="We may not fill every gig"
                description="Our student list is still small, so we will tell you honestly if we cannot find the right people."
              />
              <PromiseItem
                label="Short notice is hard"
                description="The more warning you give us, the better our chances."
              />
              <PromiseItem
                label="We are still working things out"
                description="How we match, confirm and follow up may change as we learn."
              />
            </ul>
          </div>
        </SplitSection>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="cost-heading">
        <div className="wrap">
          <Notice title="What the pilot costs">
            Taking part in the pilot is free. You do not pay Varsity Gigs
            anything. You do pay the students we provide for the work they do,
            at the rate agreed before the gig starts.
          </Notice>
        </div>
      </section>

      <CTA
        title="Pilot with us"
        subtitle="If you have a gig in mind, or just want to find out more, fill in the form and we will get back to you."
        ctaLabel="Sign up as an organiser"
        ctaHref={SIGNUP_URL}
      />
    </>
  );
}