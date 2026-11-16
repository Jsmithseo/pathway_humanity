import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Container } from "reactstrap";
import MainNavbar from "../../components/MainNavBar";
import Footer from "../../components/Footer";

const linkStyle = { color: "#20c997", textDecoration: "underline" };

export default function HolidayRecoveryAndMentalHealth() {
  const title = "Protecting Your Recovery and Mental Health During the Holidays";
  const description =
    "Practical ways to navigate holiday expectations, protect your recovery, and stay connected to mental health support.";
  const url = "https://www.pathwayhumanity.com/blog/blog29";
  const image =
    "https://www.pathwayhumanity.com/images/holiday-recovery-support.jpg";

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
        <meta
          property="og:image:alt"
          content="Illustration of two friends sharing tea and a supportive conversation during the holidays"
        />
        <meta property="article:published_time" content="2026-11-16" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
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
          <time dateTime="2026-11-16">November 16, 2026</time>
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
            src="/images/holiday-recovery-support.jpg"
            alt="Illustration of two friends sharing tea and a supportive conversation during the holidays"
            width="1536"
            height="1024"
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              borderRadius: "0.5rem",
              marginBottom: "2rem",
            }}
          />

          <p>
            An invitation arrives, and before you answer, you’re already thinking
            about who will be there, what questions they might ask, and whether
            you’ll feel comfortable staying.
          </p>

          <p>
            For someone in recovery or managing mental health challenges, the
            holidays can bring complicated feelings. You may look forward to
            seeing people while also worrying about family tension, financial
            pressure, grief, or being around alcohol and other substances.
          </p>

          <p>
            You’re allowed to acknowledge all of those feelings. You don’t have to
            feel cheerful simply because the calendar says it’s time to celebrate.
          </p>

          <p>
            SAMHSA recognizes that holiday expectations can add stress,
            particularly for people living with mental health or substance use
            conditions. Making room for your needs is a reasonable place to
            begin.{" "}
            <a
              href="https://www.samhsa.gov/blog/supporting-your-mental-health-during-holiday-season"
              style={linkStyle}
            >
              Read SAMHSA’s holiday mental health guidance.
            </a>
          </p>

          <p>
            Before committing to plans, consider what feels manageable for you
            right now. A shorter visit, a smaller gathering, or a quiet day with
            someone you trust may fit your needs. Give yourself permission to make
            decisions based on your current circumstances.
          </p>

          <p>You can communicate those decisions simply:</p>
          <ul>
            <li>“I’d love to stop by, but I’ll need to leave by seven.”</li>
            <li>“I’m keeping that part of my life private right now.”</li>
            <li>
              “I won’t be attending this year. Could we plan a call instead?”
            </li>
          </ul>

          <p>
            You can be warm and clear without explaining every detail of your
            recovery, treatment, or personal history.
          </p>

          <p>
            If you’re attending an event where substances may be present, prepare
            with your counselor, peer supporter, or another trusted person. Think
            through transportation, how you’ll leave if needed, and whom you can
            contact. If you’re traveling, check how you’ll stay connected to your
            usual recovery support. SAMHSA’s recovery guidance emphasizes planning
            ahead for holiday disruptions and maintaining supportive activities
            while away from home.{" "}
            <a
              href="https://library.samhsa.gov/sites/default/files/sma13-4152.pdf"
              style={linkStyle}
            >
              See its guidance on holidays and recovery.
            </a>
          </p>

          <p>
            Also leave room for the everyday things that help you feel steady.
            Try to maintain regular meals, a workable sleep schedule, and time to
            rest. Choose an activity that feels accessible, whether that’s a short
            walk, listening to music, or sitting somewhere quiet. These are
            options you can adapt to your energy and circumstances.{" "}
            <a
              href="https://www.samhsa.gov/blog/supporting-your-mental-health-during-holiday-season"
              style={linkStyle}
            >
              SAMHSA offers practical suggestions for caring for yourself during
              the season.
            </a>
          </p>

          <p>
            Connection deserves a place in your plans, too. Consider telling one
            trusted person what support would help:
          </p>

          <p>“Could we check in after the gathering?”</p>
          <p>“Would you come with me?”</p>
          <p>“I’m having a difficult week. Do you have time to listen?”</p>

          <p>
            Look for someone who respects your privacy, listens without judgment,
            and gives you room to make your own decisions. SAMHSA identifies those
            qualities as important when building a support system around mental
            health.{" "}
            <a
              href="https://www.samhsa.gov/mental-health/what-is-mental-health/how-to-talk/people-with-mental-health-problems"
              style={linkStyle}
            >
              Learn more about talking with people you trust.
            </a>
          </p>

          <p>
            If you’re supporting someone else, offer specific choices and respect
            their answer. Invite them for a walk or a meal. Ask before discussing
            their recovery with others. Let them decide how much they want to
            share. Listening and offering practical help are meaningful ways to
            show care.{" "}
            <a
              href="https://www.samhsa.gov/mental-health/what-is-mental-health/how-to-talk/friends-and-family"
              style={linkStyle}
            >
              Read SAMHSA’s guidance for friends and family.
            </a>
          </p>

          <p>
            As the season unfolds, your plans may need to change. You might leave
            early, ask for more support, or discover that an old tradition no
            longer fits. You can make those adjustments as you learn what you
            need.
          </p>

          <p>
            At Pathway Humanity, we support people working toward recovery,
            stability, and greater independence. Explore{" "}
            <Link href="/" style={linkStyle}>
              our services
            </Link>{" "}
            or{" "}
            <Link href="/contact" style={linkStyle}>
              contact our team
            </Link>{" "}
            to talk about your needs and learn about possible next steps.
          </p>
        </article>
      </Container>

      <Footer />
    </>
  );
}
