import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Container } from "reactstrap";
import MainNavbar from "../../components/MainNavBar";
import Footer from "../../components/Footer";

export default function FindingYourPathAfterHighSchool() {
  const title = "Finding Your Path After High School";
  const description =
    "Explore education, career pathways, and practical life skills that can help young people build confidence and prepare for adulthood.";
  const date = "2026-12-23";
  const url = "https://www.pathwayhumanity.com/blog/blog32";
  const imagePath = "/images/youth-career-pathways.jpg";
  const image = "https://www.pathwayhumanity.com" + imagePath;
  const imageAlt = "Three young people exploring their career options with a mentor";

  return (
    <>
      <Head>
        <title>{title} | Pathway Humanity</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={imageAlt} />
        <meta property="article:published_time" content={date} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={imageAlt} />
      </Head>

      <MainNavbar />

      <Container tag="main" className="py-5">
        <h1
          className="mb-3 text-center fw-bold"
          style={{ fontSize: "2.5rem", lineHeight: "1.3", color: "#fff" }}
        >
          {title}
        </h1>
        <p className="text-center mb-4" style={{ color: "#fff" }}>
          <time dateTime={date}>December 23, 2026</time>
        </p>

        <article
          style={{
            maxWidth: "850px",
            margin: "0 auto",
            lineHeight: "1.9",
            fontSize: "1.1rem",
            color: "#fff",
          }}
        >
          <img
            src={imagePath}
            alt={imageAlt}
            width={1200}
            height={675}
            className="img-fluid rounded mb-4"
            style={{ width: "100%", height: "auto" }}
          />

          <p>
            For many young people, the question “What are you going to do after
            high school?” can feel overwhelming. There are decisions about
            college, employment, finances, and independence, often at a time
            when youth are still discovering their strengths and interests.
          </p>
          <p>
            Some young people are excited about what comes next. Others feel
            uncertain, especially when they face financial hardship, family
            responsibilities, limited transportation, or a lack of access to
            career opportunities.
          </p>
          <p>
            At Pathway Humanity, we believe every young person deserves the
            opportunity to explore their potential and build a future that
            feels meaningful to them.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            There Are Many Pathways to Success
          </h2>
          <p>
            Every young person has unique interests, abilities, and
            circumstances. Exploring different opportunities can help youth
            discover what works for them.
          </p>
          <ul>
            <li>Attending a community college or university</li>
            <li>
              Learning a skilled trade through vocational training or an
              apprenticeship
            </li>
            <li>
              Gaining work experience through an internship or entry-level job
            </li>
            <li>
              Volunteering and developing new skills through community
              involvement
            </li>
          </ul>
          <p>
            Taking time to explore these options gives young people room to make
            informed decisions about their futures.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Building Confidence Through Everyday Life Skills
          </h2>
          <p>
            Preparing for adulthood involves developing practical skills that
            can support independence in any career or educational setting.
          </p>
          <p>
            Learning how to communicate professionally, manage money, prepare
            for interviews, meet deadlines, and ask for help can make the
            transition feel more manageable. Each skill takes practice, and
            every small accomplishment provides an opportunity to grow.
          </p>
          <p>
            Youth benefit from having supportive environments where they can
            ask questions, make mistakes, and learn from experience. A
            conversation with a trusted adult, a first volunteer experience, or
            a successful practice interview can help a young person feel ready
            for their next step.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Five Steps Young People Can Take Today
          </h2>
          <ol>
            <li>Write down three things you enjoy or do well.</li>
            <li>Explore a career or training program that interests you.</li>
            <li>
              Talk to a mentor, teacher, counselor, or trusted adult about your
              options.
            </li>
            <li>Choose one practical skill to work on this month.</li>
            <li>
              Set a realistic goal and check in with someone who can support
              your progress.
            </li>
          </ol>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            How Pathway Humanity Can Help
          </h2>
          <p>
            Through our mentorship program in Richmond and Antioch, California,
            Pathway Humanity helps young people explore their interests,
            develop practical skills, and prepare for education, employment, or
            apprenticeships.
          </p>
          <p>
            Participants can engage in activities such as setting goals,
            attending skills workshops, exploring careers, observing
            professionals at work, and practicing interviews. Families,
            educators, and community partners can also play an important role
            by connecting young people with these opportunities and encouraging
            their growth.
          </p>
          <p>
            When we invest in our youth, we give the next generation more
            opportunities to build stable, independent, and fulfilling lives.
          </p>
          <p className="mt-4">
            <strong>Ready to explore your next step?</strong> Learn more about{" "}
            <Link
              href="/mentorship-program"
              style={{ color: "#20c997", textDecoration: "underline" }}
            >
              Pathway Humanity’s Mentorship Program
            </Link>{" "}
            and discover how we can help you build a path toward your future.
          </p>
        </article>
      </Container>

      <Footer />
    </>
  );
}
