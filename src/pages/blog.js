import React from "react";
import Head from "next/head";
import MainNavbar from "../components/MainNavBar";
import Footer from "../components/Footer";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Button,
  CardImg,
} from "reactstrap";

const posts = [
  {
    id: 30,
    title: "Finding Your Path After High School",
    slug: "/blog/blog32",
    image: "/images/youth-career-pathways.jpg",
    imageAlt: "Three young people exploring their career options with a mentor",
    date: "December 23, 2026",
  },
  {
    id: 29,
    title: "How to Ask for Help When You Don’t Know Where to Start",
    slug: "/blog/blog31",
    image: "/images/asking-for-help.jpg",
    imageAlt: "A person looking at a phone beside an open notebook",
    date: "December 10, 2026",
  },
  {
    id: 28,
    title: "When the Holidays Feel Different: Small Ways to Stay Connected",
    slug: "/blog/blog30",
    image: "/images/holiday-connection.jpg",
    imageAlt: "Three neighbors talking over bowls of soup at a kitchen table",
    date: "November 27, 2026",
  },
  {
    id: 27,
    title: "Protecting Your Recovery and Mental Health During the Holidays",
    slug: "/blog/blog29",
    // Photo by Brooke Cagle: https://unsplash.com/photos/VQSSkPs-Foo (Unsplash License).
    image: "/images/holiday-recovery-coffee-photo.jpg",
    imageAlt: "Two friends talking over coffee at a cafe",
    date: "November 16, 2026",
  },
  {
    id: 26,
    title: "A Check-In Can Change the Day: Building Everyday Mental Health Support",
    slug: "/blog/blog28",
    image: "/images/blog28.jpg",
    date: "October 29, 2026",
  },
  {
    id: 25,
    title: "Mental Health and Belonging: The Power of Community Support",
    slug: "/blog/blog27",
    image: "/images/blog27.png",
    date: "October 15, 2026",
  },
  {
    id: 24,
    title: "Mental Health and Workforce Readiness: Building Confidence During Life Transitions",
    slug: "/blog/blog26",
    image: "/images/blog24.png",
    date: "September 28, 2026",
  },
  {
    id: 23,
    title: "Digital Literacy: Preparing Youth and Adults for Today’s Workforce",
    slug: "/blog/blog25",
    image: "/images/blog23.jpg", // put your 414x275 img here when you upload it
    date: "July 10 2026",
  },
  {
    id: 22,
    title: "Men’s Mental Health Month: Why Support, Honesty, and Community Matter",
    slug: "/blog/blog24",
    image: "/images/blog22.jpg", // put your 414x275 img here when you upload it
    date: "June 29 2026",
  },

  {
    id: 21,
    title: "When Everything Feels Urgent: How to Calm Down and Choose Your Next Step",
    slug: "/blog/blog23",
    image: "/images/blog21.jpg", // put your 414x275 img here when you upload it
    date: "May 18 2026",
  },
  {
    id: 20,
    title: "When Everything Feels Urgent: How to Calm Down and Choose Your Next Step",
    slug: "/blog/blog22",
    image: "/images/blog20.jpg", // put your 414x275 img here when you upload it
    date: "April 7 2026",
  },

  {
    id: 19,
    title: "A low-pressure way to start when your brain says, “not today.",
    slug: "/blog/blog21",
    image: "/images/blog19.jpg", // put your 414x275 img here when you upload it
    date: "March 20 2026",
  },
  {
    id: 18,
    title: "The 30-Minute Reset: A Simple Routine to Get Back on Track",
    slug: "/blog/blog20",
    image: "/images/blog18.jpg", // put your 414x275 img here when you upload it
    date: "March 9 2026",
  },
  {
    id: 17,
    title: "Build Better Habits When You’re Overwhelmed",
    slug: "/blog/blog19",
    image: "/images/blog17.jpg", // put your 414x275 img here when you upload it
    date: "Febuary 9 2026",
  },
  {
    id: 16,
    title: "Building Confidence When Life Feels Unstable",
    slug: "/blog/blog18",
    image: "/images/blog16.jpg", // put your 414x275 img here when you upload it
    date: "January 26 2026",
  },
  {
    id: 15,
    title: "Reset Your Nervous System: Simple Tools for Stressful Days",
    slug: "/blog/blog17",
    image: "/images/blog15.jpg", // put your 414x275 img here when you upload it
    date: "January 16 2026",
  },
  {
    id: 14,
    title: "New Year, New Steps: Building Momentum Without Burnout",
    slug: "/blog/blog16",
    image: "/images/blog14.jpg", // put your 414x275 img here when you upload it
    date: "January 5 2026",
  },
  {
    id: 13,
    title: "Helping Young Adults Navigate Anxiety in the Digital Age",
    slug: "/blog/blog15",
    image: "/images/blog13.jpg", // put your 414x275 img here when you upload it
    date: "December 12 2025",
  },
  {
    id: 12,
    title: "Talking to Teens About Mental Health",
    slug: "/blog/blog14",
    image: "/images/blog12.jpg", // put your 414x275 img here when you upload it
    date: "December 3 2025",
  },
  {
    id: 11,
    title: "Men’s Mental Health Matters",
    slug: "/blog/blog13",
    image: "/images/blog11.jpg", // put your 414x275 img here when you upload it
    date: "November 12 2025",
  },
  {
    id: 10,
    title: "Why Youth Mentorship Programs Matter",
    slug: "/blog/blog12",
    image: "/images/blog10.jpg",
    date: "October 29 2025",
  },
  {
    id: 9,
    title: "The 10-Minute Reset for Overwhelming Days",
    slug: "/blog/blog11",
    image: "/images/blog9.jpg",
    date: "October 16 2025",
  },
  {
    id: 8,
    title: "Five Everyday Practices to Stabilize Mental Wellness",
    slug: "/blog/blog10",
    image: "/images/blog8.jpg",
    date: "October 9 2025",
  },
  {
    id: 7,
    title: "How to Talk About an Employment Gap After Treatment ",
    slug: "/blog/blog9",
    image: "/images/blog7.jpg",
    date: "September 25 2025",
  },
  {
    id: 6,
    title: " From Surviving to Working: A Step-by-Step Employment Roadmap",
    slug: "/blog/blog6",
    image: "/images/blog6.jpg",
    date: "September 18 2025",
  },
  {
    id: 5,
    title: "Transitional Housing 101: What to Expect (Day by Day)",
    slug: "/blog/blog5",
    image: "/images/blog5.jpg",
    date: "September 5 2025",
  },
  {
    id: 4,
    title: "What “Whole-Person Care” Really Means (And Why It Works)",
    slug: "/blog/blog4",
    image: "/images/blog4.jpg",
    date: "August 27, 2025",
  },
  {
    id: 3,
    title: "What is Transitional Housing?",
    slug: "/blog/blog3",
    image: "/images/blog3.jpg",
    date: "July 15, 2025",
  },
  {
    id: 2,
    title: "Mentoring is important to helping our youth",
    slug: "/blog/blog2",
    image: "/images/blog2.jpg",
    date: "July 12, 2025",
  },
  {
    id: 1,
    title: "Bay Area Food Insecurity: A Crisis in the Midst of Plenty",
    slug: "/blog/blog1",
    image: "/images/blog1.jpg",
    date: "July 10, 2025",
  },
];

export default function BlogPage() {
  return (
    <>
      <Head>
        <title>Blog</title>
      </Head>
      <MainNavbar />
      <Container className="py-5">
        <h1
          className="text-center mb-4"
          style={{
            color: "#fff",
          }}
        >
          Blog
        </h1>
        <Row>
          {posts.map((post) => (
            <Col md="4" className="mb-4" key={post.id}>
              <Card className="h-100 shadow-sm">
                {post.image && (
                  <div
                    style={{
                      width: "100%",
                      height: "275px", // target height
                      overflow: "hidden",
                    }}
                  >
                    <CardImg
                      top
                      src={post.image}
                      alt={post.imageAlt || post.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover", // crops nicely
                      }}
                    />
                  </div>
                )}
                <CardBody>
                  <span
                    className="badge rounded-pill mb-3"
                    style={{
                      backgroundColor: "#20c997",
                      color: "#fff",
                      padding: "0.5rem 1rem",
                      fontSize: "0.85rem",
                    }}
                  >
                    {post.date}
                  </span>
                  <CardTitle tag="h5">{post.title}</CardTitle>
                  {post.excerpt && <CardText>{post.excerpt}</CardText>}
                  <Button
                    style={{
                      backgroundColor: "#20c997",
                      borderColor: "#20c997",
                    }}
                    href={post.slug}
                  >
                    Read More
                  </Button>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      <Footer />
    </>
  );
}
