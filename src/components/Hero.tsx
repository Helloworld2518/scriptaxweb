import { useEffect, useState } from "react";
import { articles } from "../data/content";
import Button from "./Button";
import SmartLink from "./SmartLink";
import type { Article } from "../data/content";

export default function Hero({ articles }: { articles: Article[] }) {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <h1>
            LAW & TAX ADVICE FOR FOUNDERS, GROWING COMPANIES & FAMILY BUSINESSES
            <span className="hero__big">Clear answers</span>
          </h1>
          <p className="hero__lead">
            Scriptax brings legal and tax thinking together, so you get one coherent view instead of two separate opinions. We agree on scope and fees upfront and deliver advice you can act on.
          </p>
          <div className="row">
            <Button href="#services">How can we help you?</Button>
            <Button href="/about-us" variant="outline">About Scriptax</Button>
          </div>
        </div>

        <aside className="hero__insights">
        <h2>Insights</h2>
        <ul>
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <small>{a.date}</small>
              <SmartLink href={a.href}>{a.title}</SmartLink>
            </li>
          ))}
        </ul>
        <SmartLink className="link" href="/insights">View all insights</SmartLink>
      </aside>
      </div>
    </section>
  );
}
