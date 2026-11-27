import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Container } from "reactstrap";
import MainNavbar from "../../components/MainNavBar";
import Footer from "../../components/Footer";

export default function StayingConnectedDuringTheHolidays() {
  const title =
    "When the Holidays Feel Different: Small Ways to Stay Connected";
  const desc =
    "Practical ways to make plans, offer support, and stay connected when holiday routines change.";
  const date = "2026-11-27";
  const url = "https://www.pathwayhumanity.com/blog/blog30";
  const image = "https://www.pathwayhumanity.com/images/holiday-connection.jpg";
  const imageAlt = "Three neighbors talking over bowls of soup at a kitchen table";

  return (
    <>
      <Head>
        <title>{title} | Pathway Humanity</title>
        <meta name="description" content={desc} />
        <meta
          name="keywords"
          content="holiday connection, community support, changing routines, social connection, Pathway Humanity"
        />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={imageAlt} />
        <meta property="article:published_time" content={date} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={desc} />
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
          <time dateTime={date}>November 27, 2026</time>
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
          <p>
            A holiday can change the rhythm of an ordinary week. School is out,
            work shifts move around, and the people you usually see may be
            traveling or busy. A move, a loss, or a change in family
            responsibilities can make a familiar day feel different, too.
          </p>

          <p>
            At Pathway Humanity, we believe that belonging grows through
            everyday moments. When routines change, it helps to make a little
            room for the people and activities you want to keep in your week.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Decide what would feel manageable
          </h2>

          <p>
            Take a moment to think about what you would enjoy this week and
            what you have the energy, time, or money to do. You might want a
            quiet visit with a friend, a familiar meal at home, or a chance to
            get outside. You can also keep part of a tradition that matters to
            you, like making one favorite dish or calling someone you usually
            see in person.
          </p>

          <p>
            If you know a particular day will feel long, choose one thing to
            put on the calendar. Think about the time of day you would most
            like company and reach out to someone who might be free then.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Make an invitation easy to answer
          </h2>

          <p>
            A specific invitation helps people picture what they are being
            asked to do. Offer a time and an activity, then give them room to
            suggest something else or decline.
          </p>

          <ul>
            <li>“I’m taking a walk Saturday morning. Want to join me?”</li>
            <li>“Would you have ten minutes for a call on Sunday?”</li>
            <li>“I’m making soup tomorrow. Would you like me to bring some by?”</li>
            <li>“Would a quick visit next week work better for you?”</li>
          </ul>

          <p>
            If you are the one who would like company, it is okay to say so.
            “My plans changed this weekend, and I’d enjoy catching up” gives
            someone a clear way to respond.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Think about what makes it possible to join
          </h2>

          <p>
            Before making a shared plan, think about what it asks of everyone.
            A gathering may be hard to get to without a car, and an evening
            plan may be difficult for someone working late or caring for a
            family member. If you can, offer a daytime option, a place near
            transit, or a phone call.
          </p>

          <p>
            You can also say up front how long you expect to stay and whether
            people need to bring anything. “I’ll be there from two to three.
            Just bring yourself” makes it easier for someone to decide if the
            plan works for them.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Give yourself room to change the plan
          </h2>

          <p>
            Some days, a short visit is all you have room for. If you want to
            see people at a gathering, you can let the host know you expect to
            stay for an hour. If plans change at the last minute, you can ask
            to meet another day or send a message when you have a quiet moment.
          </p>

          <p>
            The days after a holiday can feel quiet, especially when visitors
            leave or people return to work. If you enjoyed spending time with
            someone, offer another simple plan for the following week.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Start with one person or one plan
          </h2>

          <p>
            Think about someone you would like to hear from, or someone who
            might appreciate hearing from you. Pick a time, suggest something
            simple, and see what works for both of you.
          </p>

          <p>
            Pathway Humanity supports individuals and communities through
            education, mentorship, and workforce development. We believe people
            deserve practical support and a place to feel welcome through every
            season of change.
          </p>

          <p className="mt-3">
            <Link
              href="/blog/blog28"
              style={{ color: "#20c997", textDecoration: "underline" }}
            >
              Read our earlier post on checking in with someone you care about.
            </Link>
          </p>

          <p className="mt-3">
            <Link
              href="/contact"
              style={{ color: "#20c997", textDecoration: "underline" }}
            >
              Contact Pathway Humanity to learn more about mentorship and
              community support.
            </Link>
          </p>
        </article>
      </Container>

      <Footer />
    </>
  );
}
