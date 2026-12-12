import type { Metadata } from "next";
import Link from "next/link";
import { baseOpenGraph, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Children's sermons written and presented over the last 15+ years, collected here so they can be preserved and shared freely with churches, teachers, and families.",
  alternates: { canonical: "/about/" },
  openGraph: { ...baseOpenGraph, type: "website", url: "/about/" },
};

export default function AboutPage() {
  return (
    <article>
      <h1 className="font-serif text-4xl font-semibold">About</h1>

      <div className="prose prose-lg mt-8 max-w-none prose-stone prose-headings:font-serif prose-headings:text-ink">
        <p className="lead">
          I started writing children&rsquo;s sermons back in 2010 after being
          called by the Holy Spirit seemingly out of nowhere &mdash; that&apos;s
          an entirely different story. On Sunday mornings, the kids would come
          up front during the worship service, sit down on the steps, and wait
          to see what I had brought them that day. This site is my way of
          preserving those messages and sharing them with anyone who might find
          them useful.
        </p>

        <p>
          Over the years, the ideas came from just about everywhere: a
          restaurant in an airport, one morning when I hit every red light on
          the way to church, a local radio show, the back seat of the car on the
          way to soccer practice, YouTube videos of people walking into
          fountains while staring at their phones, and even a drug commercial on
          TV. Most weeks, I started with the Gospel reading and asked myself one
          question: what in a child&rsquo;s everyday world could help them see
          what Jesus was saying?
        </p>

        <p>
          Also, my name is Mark and, as the author of these sermons, I thought
          the reference to Mark 10:14 would be fitting.
        </p>

        <p>
          The result is a mix of object lessons, games, quizzes, skits, poems,
          and a few silly songs. Some follow the seasons of the church year,
          from Advent and Christmas through Lent, Easter, Pentecost, and Trinity
          Sunday. Others are just for an ordinary Sunday. Almost all of them ask
          the children to talk, guess, vote, or shout out an answer, because
          kids remember what they get to be a part of.
        </p>

        <h2>Why &ldquo;Mark 10:14&rdquo;?</h2>
        <blockquote>
          <p>
            &ldquo;{site.verse.text}&rdquo;
            <br />
            <span className="text-base not-italic">
              &mdash; {site.verse.reference}
            </span>
          </p>
        </blockquote>
        <p>
          When people brought their children to Jesus, the disciples tried to
          send them away. Jesus wouldn&rsquo;t have it. He welcomed the
          children, took them in His arms, and blessed them. A children&rsquo;s
          sermon is a small way of doing the same thing: making room for the
          youngest people in church, right up front, and telling them that
          God&rsquo;s love is for them too.
        </p>

        <h2>Using these sermons</h2>
        <p>
          Pastors, Sunday school teachers, children&rsquo;s ministry leaders,
          parents, and grandparents are all welcome to read, adapt, and present
          any of these messages in their own congregations, classrooms, or
          homes. Change the stories to fit your own life, swap in your own
          examples, and make them yours. A mention of where you found them is
          always appreciated, but never required.
        </p>
        <p>
          Each sermon lists its Bible passages, the church season it fits (if
          any), and any materials you&rsquo;ll need. The italic note at the top
          of each one explains where the idea came from or offers tips for
          presenting it. Use the <strong>Save as PDF</strong> button on any
          sermon to print a clean copy to bring with you.
        </p>
        <p>
          A few sermons borrow a song lyric, a poem, or a prayer from someone
          else. Those are credited where they appear, and they belong to their
          original authors.
        </p>
        <p>
          Start by <Link href="/">browsing all the sermons</Link>, or{" "}
          <Link href="/search/">search</Link> for a Bible passage, a season, or
          a topic.
        </p>

        <h2>About the author</h2>
        <p>
          Father, husband, outdoorsman, and a lifelong believer. It took me a
          long time to really understand what God&rsquo;s Word is all about, and
          creating these children&rsquo;s sermons has helped me understand the
          Bible just as much as, if not more, than the children I presented them
          to. I hope they bring a little joy and a little of God&rsquo;s love to
          your Sunday mornings too.
        </p>
        <p>
          If you have questions, feedback, or a story about using one of these
          sermons, I&rsquo;d love to hear from you at{" "}
          <a href="mailto:mark1014sermons@gmail.com">
            mark1014sermons@gmail.com
          </a>
          .
        </p>
      </div>
    </article>
  );
}
