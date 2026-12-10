import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Container } from "reactstrap";
import MainNavbar from "../../components/MainNavBar";
import Footer from "../../components/Footer";

export default function AskingForHelp() {
  const title = "How to Ask for Help When You Don’t Know Where to Start";
  const description =
    "Find words for a first call or message, ask about housing, recovery, or job support, and leave the conversation with a clear next step.";
  const date = "2026-12-10";
  const url = "https://www.pathwayhumanity.com/blog/blog31";
  const image = "https://www.pathwayhumanity.com/images/asking-for-help.jpg";
  const imageAlt = "A person looking at a phone beside an open notebook";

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
          <time dateTime={date}>December 10, 2026</time>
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
            You open a contact form and get as far as the message box. Or you
            find a phone number and wonder what you’ll say if someone picks up.
            When housing, work, or recovery is on your mind, choosing where to
            start can feel like one more thing to figure out. A first
            conversation can be as simple as asking who to talk to.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Write one sentence about what you need
          </h2>
          <p>
            Think about what would make the next few days easier. You might
            want to understand your housing options, ask what recovery support
            is available, or get help preparing to return to work. Put that in
            one sentence you can read aloud or paste into a message.
          </p>
          <ul>
            <li>
              “I’m looking for information about transitional housing. Who
              should I speak with?”
            </li>
            <li>
              “I’d like to ask about recovery support. What does a first
              appointment look like?”
            </li>
            <li>
              “I’m getting ready to go back to work. Is there someone who can
              help me prepare?”
            </li>
          </ul>
          <p>
            If several things are going on at once, try “I’m dealing with a few
            changes and could use help figuring out where to start.” If there’s
            a deadline, such as a move-out date or an upcoming interview, say
            when it is so the person understands your timeline.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Ask what happens next
          </h2>
          <p>
            Once you’ve explained why you’re reaching out, ask what the next
            step involves. Will someone call you back? Do you need to schedule
            a visit? Is there anything to bring or fill out? If you use a
            general contact form, a short description of what you need is
            enough to open the conversation. You can ask how to share any
            private information if it’s needed later.
          </p>
          <p>
            Before you finish, write down the next step and who will handle it.
            If someone plans to call back, let them know when and how they can
            reach you. If the program is full or serves a different area, ask
            whether they know another place you could contact.
          </p>

          <h2 className="mt-4 mb-3" style={{ fontSize: "1.7rem" }}>
            Ask someone to sit with you if that helps
          </h2>
          <p>
            A friend or someone you trust can help you practice what to say,
            sit nearby while you call, or take notes while you talk. Try asking
            for something specific, like “Can you sit with me for ten minutes
            while I make this call?” You can decide how much of the
            conversation you want them to hear.
          </p>

          <p className="mt-4">
            If you’re exploring housing, recovery, or job readiness support, you
            can{" "}
            <Link
              href="/contact"
              style={{ color: "#20c997", textDecoration: "underline" }}
            >
              contact Pathway Humanity
            </Link>{" "}
            and tell us what you’d like help with first.
          </p>
        </article>
      </Container>

      <Footer />
    </>
  );
}
