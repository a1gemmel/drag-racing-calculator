import { Fragment, type ReactNode } from "react";

/**
 * Minimal Markdown renderer for CHANGELOG.md and HELP.md: # / ## / ### headings, paragraphs, "- " bullet
 * lists and "1. " numbered lists (indented lines continue the item; blank lines between items keep one list),
 * [links](https://…), `code` and **bold**. Builds React elements
 * (no HTML strings), so nothing in the file can inject markup. Anything else renders as plain text.
 */
export function renderMarkdown(text: string): ReactNode[] {
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let ordered: { start: number } | null = null; // the open list is numbered
  let blankAfterItem = false; // a blank line followed the last item; the next item of the same kind continues the list

  const flushParagraph = () => {
    if (paragraph.length) blocks.push(<p key={blocks.length}>{renderInline(paragraph.join(" "))}</p>);
    paragraph = [];
  };
  const flushList = () => {
    if (list.length) {
      const items = list.map((item, i) => <li key={i}>{renderInline(item)}</li>);
      blocks.push(
        ordered ? (
          <ol key={blocks.length} start={ordered.start === 1 ? undefined : ordered.start}>
            {items}
          </ol>
        ) : (
          <ul key={blocks.length}>{items}</ul>
        ),
      );
    }
    list = [];
    ordered = null;
    blankAfterItem = false;
  };

  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    const bullet = /^\s*[-*]\s+(.*)$/.exec(line);
    const numbered = /^\s*(\d+)[.)]\s+(.*)$/.exec(line);
    if (blankAfterItem && line.trim() !== "" && !(ordered ? numbered : bullet)) flushList();
    blankAfterItem = false;
    if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      const content = renderInline(heading[2]);
      blocks.push(
        level === 1 ? <h1 key={blocks.length}>{content}</h1> : level === 2 ? <h2 key={blocks.length}>{content}</h2> : <h3 key={blocks.length}>{content}</h3>,
      );
    } else if (bullet || numbered) {
      flushParagraph();
      if (list.length && !!ordered !== !!numbered) flushList();
      if (numbered && !list.length) ordered = { start: Number(numbered[1]) };
      list.push(numbered ? numbered[2] : bullet![1]);
    } else if (line.trim() === "") {
      flushParagraph();
      blankAfterItem = list.length > 0;
    } else if (list.length && /^\s+/.test(line)) {
      list[list.length - 1] += ` ${line.trim()}`;
    } else {
      flushList();
      paragraph.push(line.trim());
    }
  }
  flushParagraph();
  flushList();
  return blocks;
}

const INLINE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|`([^`]+)`|\*\*([^*]+)\*\*/g;

/** Links (http/https only), `code` and **bold** inside a line of text. */
export function renderInline(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    const [, linkText, href, code, bold] = match;
    const key = parts.length;
    if (href) {
      parts.push(
        <a key={key} href={href} target="_blank" rel="noreferrer">
          {linkText}
        </a>,
      );
    } else if (code) {
      parts.push(<code key={key}>{code}</code>);
    } else {
      parts.push(<strong key={key}>{bold}</strong>);
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length === 1 ? parts[0] : <Fragment>{parts}</Fragment>;
}

/**
 * The help page (HELP.md): Markdown as renderMarkdown, except each "### " heading becomes a collapsed
 * question (<details>) whose answer is everything up to the next heading.
 */
export function renderHelp(text: string): ReactNode[] {
  const blocks: ReactNode[] = [];
  let plain: string[] = [];
  let question: { title: string; body: string[] } | null = null;
  const flush = () => {
    if (question) {
      blocks.push(
        <details key={blocks.length} className="faq">
          <summary>{renderInline(question.title)}</summary>
          <div className="faq-answer">{renderMarkdown(question.body.join("\n"))}</div>
        </details>,
      );
    } else if (plain.length) {
      blocks.push(<Fragment key={blocks.length}>{renderMarkdown(plain.join("\n"))}</Fragment>);
    }
    question = null;
    plain = [];
  };
  for (const line of text.split(/\r?\n/)) {
    const heading = /^(#{1,3})\s+(.*)$/.exec(line.trimEnd());
    if (heading) {
      flush();
      if (heading[1].length === 3) question = { title: heading[2], body: [] };
      else plain.push(line);
    } else if (question) {
      question.body.push(line);
    } else {
      plain.push(line);
    }
  }
  flush();
  return blocks;
}
