import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import helpText from "../../HELP.md?raw";
import { renderHelp, renderMarkdown } from "./markdown";

const html = (text: string) => renderToStaticMarkup(<>{renderMarkdown(text)}</>);

describe("renderMarkdown", () => {
  it("renders headings, paragraphs and bullet lists", () => {
    expect(html("# Changelog\n\nIntro line\ncontinues.\n\n## v0.1.0 — 2026-11-25\n\n- One\n- Two\n  wrapped")).toBe(
      "<h1>Changelog</h1><p>Intro line continues.</p><h2>v0.1.0 — 2026-11-25</h2><ul><li>One</li><li>Two wrapped</li></ul>",
    );
  });

  it("renders links, code and bold inline", () => {
    expect(html("See [semver](https://semver.org), `main` and **bold**.")).toBe(
      '<p>See <a href="https://semver.org" target="_blank" rel="noreferrer">semver</a>, <code>main</code> and <strong>bold</strong>.</p>',
    );
  });

  it("escapes HTML and ignores non-http links", () => {
    expect(html("- <img src=x onerror=alert(1)> [x](javascript:alert(1))")).toBe(
      "<ul><li>&lt;img src=x onerror=alert(1)&gt; [x](javascript:alert(1))</li></ul>",
    );
  });

  it("renders the real changelog without dropping any version", () => {
    const text = __CHANGELOG__;
    const versions = [...text.matchAll(/^## (v\S+)/gm)].map((m) => m[1]);
    const out = html(text);
    for (const version of versions) expect(out).toContain(`<h2>${version}`);
  });
});

describe("numbered lists", () => {
  it("keeps numbered items separated by blank lines in one list, then ends it at a paragraph", () => {
    expect(html("Intro:\n\n1. One\n\n2. Two\n   wrapped\n\n3. **Three**\n\nAfter.")).toBe(
      "<p>Intro:</p><ol><li>One</li><li>Two wrapped</li><li><strong>Three</strong></li></ol><p>After.</p>",
    );
  });

  it("starts at the first number and splits when the list kind changes", () => {
    expect(html("3. C\n4. D\n- E")).toBe('<ol start="3"><li>C</li><li>D</li></ol><ul><li>E</li></ul>');
  });
});

describe("renderHelp", () => {
  const help = (text: string) => renderToStaticMarkup(<>{renderHelp(text)}</>);

  it("turns each ### heading into a collapsed question holding everything up to the next heading", () => {
    expect(help("## About\n\nIntro.\n\n## FAQ\n\n### Why?\n\nBecause **fast**.\n\n- One\n\n### How?\n\nLike this.")).toBe(
      "<h2>About</h2><p>Intro.</p><h2>FAQ</h2>" +
        '<details class="faq"><summary>Why?</summary><div class="faq-answer"><p>Because <strong>fast</strong>.</p><ul><li>One</li></ul></div></details>' +
        '<details class="faq"><summary>How?</summary><div class="faq-answer"><p>Like this.</p></div></details>',
    );
  });

  it("renders the repo's HELP.md with an About section and at least one question", () => {
    const out = help(helpText);
    expect(out).toContain("<h2>About</h2>");
    expect(out).toContain("<h2>FAQ</h2>");
    expect(out).toMatch(/<details class="faq"><summary>/);
    expect(out).not.toMatch(/<details[^>]* open/);
  });
});
