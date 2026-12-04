import type { Metadata } from "next";
import Link from "next/link";
import BuildingLive from "@/components/BuildingLive";

export const metadata: Metadata = {
  alternates: { canonical: "/building" },
  title: "Building | Kumar Miskin",
  description:
    "Live view of what Kumar Miskin is shipping: recent commits, pull requests, and upstream open-source contributions, pulled from the GitHub API.",
};

const tools = [
  {
    name: "pkgcheck",
    href: "https://kumar-miskin.github.io/pkgcheck/",
    text: "Paste a package.json or requirements.txt and see which dependencies do not exist on npm or PyPI, are deprecated, or are several major versions behind. Runs in the browser, with a CLI and a small MCP server. Early version, built with AI help.",
    meta: "JavaScript · MIT",
  },
  {
    name: "apiverify",
    href: "https://github.com/kumar-miskin/apiverify",
    text: "Checks whether a Python API exists in an exact package version, from the package source. Answers verified, not_found or cannot_verify instead of guessing. Published on PyPI, with an MCP server.",
    meta: "Python",
  },
  {
    name: "Bitcoin and macro research",
    href: "https://github.com/kumar-miskin/btc-macro-analysis",
    text: "Code behind the Bitcoin and macro charts I post on X, plus a reproducible research toolkit (bitcoin-macro-lab).",
    meta: "Python",
  },
];

export default function BuildingPage() {
  return (
    <main className="article-page">
      <div className="container container--narrow">
        <Link href="/" className="article-page__back">
          &larr; Back to home
        </Link>
        <header className="article-page__header">
          <h1 className="article-page__title">Building</h1>
          <p className="article-page__lede">
            What I&apos;m shipping: recent activity, my repos, and the state
            of my upstream contributions. Live from the GitHub API when
            available, with a timestamped snapshot as fallback.
          </p>
        </header>
        <section>
          <h2 className="building__heading">Recent tools</h2>
          <ul className="building__list">
            {tools.map((t) => (
              <li key={t.name} className="building__row">
                <div className="building__rowbody">
                  <a href={t.href}>{t.name}</a>
                  <span className="building__title">{t.text}</span>
                </div>
                <span className="building__meta">{t.meta}</span>
              </li>
            ))}
          </ul>
        </section>
        <BuildingLive />
      </div>
    </main>
  );
}
