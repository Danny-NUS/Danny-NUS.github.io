#!/usr/bin/env python3
"""Render publications.json into index.html; no third-party packages required.

Run from any directory:
    python3 scripts/render_publications.py
    python3 scripts/render_publications.py --output /tmp/danny-publications.html

Three regions of index.html are rewritten, each between its own markers:
    <!-- DATA:START -->          the paper records the 3D studio reads (JSON)
    <!-- SELECTED:START -->      the figure cards for papers with "selected"
    <!-- PUBLICATIONS:START -->  the full list, grouped by year

The --output form writes all three fragments to one file and leaves index.html alone.
"""

import argparse
from collections import OrderedDict
import html
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent.parent
ME = "Junchuan Zhao"

# Lane order, top to bottom. Keys match the "category" values in publications.json.
LANES = OrderedDict([
    ("speech", "Voice"),
    ("music", "Music & Audio"),
    ("human", "Human Animation"),
    ("affective", "Affective"),
])
SEARCH_WORDS = {
    "speech": "voice speech singing",
    "music": "music audio",
    "human": "human motion animation gesture face",
    "affective": "affective emotion",
}
ROLE_LABEL = {
    "first": "First author",
    "cofirst": "Co-first author",
    "corresponding": "Corresponding author",
    "coauthor": "Co-author",
}


class AuthorMarkup(HTMLParser):
    """Keep author emphasis while treating all text as untrusted HTML."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.markup = []
        self.text = []
        self.bold_depth = 0

    def handle_starttag(self, tag, attrs):
        if tag == "b":
            self.markup.append("<b>")
            self.bold_depth += 1

    def handle_endtag(self, tag):
        if tag == "b" and self.bold_depth:
            self.markup.append("</b>")
            self.bold_depth -= 1

    def handle_data(self, data):
        self.markup.append(html.escape(data))
        self.text.append(data)

    def result(self):
        self.close()
        return (
            "".join(self.markup) + "</b>" * self.bold_depth,
            "".join(self.text),
        )


def authors(value):
    parser = AuthorMarkup()
    parser.feed(value)
    return parser.result()


def escape(value):
    return html.escape(str(value), quote=True)


def slug(value):
    result = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    if not result:
        raise ValueError("Publication IDs must contain letters or numbers.")
    return result


def url(value):
    parsed = urlsplit(value)
    if parsed.scheme not in {"https", "http"} or not parsed.netloc:
        raise ValueError("Publication links must be absolute HTTP(S) URLs: " + value)
    return escape(value)


def asset(value):
    if not re.fullmatch(r"assets/[A-Za-z0-9_./-]+", value) or ".." in value:
        raise ValueError("Images must be relative paths inside assets/: " + value)
    if not (ROOT / value).is_file():
        raise ValueError("Image file not found: " + value)
    return escape(value)


def categories(paper):
    value = paper["category"]
    values = [value] if isinstance(value, str) else list(value)
    for item in values:
        if item not in LANES:
            raise ValueError(f"Unknown category {item!r} in {paper['title']}")
    return values


def role(author_text):
    """first, cofirst, corresponding or coauthor, read from the author string."""
    names = [name.strip() for name in author_text.split(",")]
    for index, name in enumerate(names):
        if ME in name:
            if index == 0:
                return "first"
            if "*" in name:
                return "cofirst"
            if "†" in name:
                return "corresponding"
            return "coauthor"
    raise ValueError(f"{ME} not found in authors: {author_text}")


def short_name(paper):
    """The paper's nickname: an explicit "short", or a title prefix of up to three words."""
    if paper.get("short"):
        return paper["short"]
    head, sep, _ = paper["title"].partition(": ")
    if sep and len(head.split()) <= 3:
        return head
    return ""


def prepare(papers):
    """Validate entries and attach the derived fields every renderer uses."""
    ids = set()
    prepared = []
    for index, paper in enumerate(papers):
        paper_id = slug(paper.get("id") or paper["title"])
        if paper_id in ids:
            raise ValueError("Duplicate publication ID: " + paper_id)
        ids.add(paper_id)
        author_html, author_text = authors(paper["authors"])
        links = paper.get("links", {})
        prepared.append({
            **paper,
            "_index": index,
            "_id": paper_id,
            "_year": int(paper["year"]),
            "_cats": categories(paper),
            "_author_html": author_html,
            "_author_text": author_text,
            "_role": role(author_text),
            "_short": short_name(paper),
            "_paper_url": links.get("pdf") or links.get("arxiv"),
            "_venue_year": f'{paper["venue"]} {paper["year"]}',
        })
    return prepared


def link_list(paper, css_class):
    links = paper.get("links", {})
    output = []
    for label, target in [
        ("Paper", paper["_paper_url"]), ("Demo", links.get("page")),
        ("Code", links.get("code")), ("Data", links.get("data")),
    ]:
        if target:
            output.append(f'<a class="{css_class}" href="{url(target)}" data-kind="{label.lower()}">{label}</a>')
    return output


def mini_note(paper, extra=""):
    cat = paper["_cats"][0]
    return (f'<span class="note-mark{extra}" data-cat="{cat}" data-role="{paper["_role"]}" '
            f'title="{ROLE_LABEL[paper["_role"]]}"></span>')


# ---------------------------------------------------------------- data for the 3D studio

def render_data(papers):
    """Compact JSON the studio script reads, so the page needs no extra request."""
    timeline = sorted(papers, key=lambda p: (p["_year"], -p["_index"]))
    records = []
    for paper in timeline:
        links = paper.get("links", {})
        records.append({
            "id": paper["_id"],
            "title": paper["title"],
            "short": paper["_short"],
            "authors": paper["_author_html"],
            "venue": paper["venue"],
            "where": paper["conference"].rstrip("."),
            "year": paper["_year"],
            "cats": paper["_cats"],
            "role": paper["_role"],
            "selected": bool(paper.get("selected")),
            "isNew": bool(paper.get("new")),
            "image": paper.get("image", ""),
            "blurb": paper.get("blurb", ""),
            "summary": paper.get("summary", ""),
            "links": {
                key: value for key, value in {
                    "paper": paper["_paper_url"], "demo": links.get("page"),
                    "code": links.get("code"), "data": links.get("data"),
                }.items() if value
            },
        })
    payload = json.dumps(records, ensure_ascii=False, separators=(",", ":"))
    payload = payload.replace("<", "\\u003c")  # keeps "</script>" and "<!--" out of the tag
    return f'<script type="application/json" id="studio-papers">{payload}</script>\n'


# ---------------------------------------------------------------- selected cards

def render_selected(papers):
    chosen = [paper for paper in papers if paper.get("selected")]
    chosen.sort(key=lambda p: (p["selected"] if isinstance(p["selected"], int) and not isinstance(p["selected"], bool) else 99, p["_index"]))
    out = ['<div class="feature-grid">']
    for paper in chosen:
        name = paper["_short"] or paper["title"]
        target = paper.get("links", {}).get("page") or paper["_paper_url"]
        out.append(f'  <article class="feature" data-paper="{escape(paper["_id"])}">')
        if paper.get("image"):
            image = asset(paper["image"])
            figure = f'<img src="{image}" alt="Overview figure of {escape(name)}" loading="lazy" decoding="async">'
            if target:
                figure = f'<a class="feature-figure" href="{url(target)}" tabindex="-1" aria-hidden="true">{figure}</a>'
            else:
                figure = f'<div class="feature-figure">{figure}</div>'
            out.append("    " + figure)
        out.extend([
            '    <div class="feature-body">',
            f'      <p class="feature-meta">{mini_note(paper)}<span class="feature-venue">{escape(paper["_venue_year"])}</span>'
            f'<span class="feature-role">{ROLE_LABEL[paper["_role"]]}</span></p>',
        ])
        heading = escape(name)
        if paper["_paper_url"]:
            heading = f'<a href="{url(paper["_paper_url"])}" title="{escape(paper["title"])}">{heading}</a>'
        # a paper without a nickname shows its whole title, set smaller
        name_class = "feature-name" if paper["_short"] else "feature-name is-title"
        out.append(f'      <h3 class="{name_class}">{heading}</h3>')
        blurb = paper.get("blurb") or (paper["title"] if paper["_short"] else "")
        if blurb:
            out.append(f'      <p class="feature-blurb">{escape(blurb)}</p>')
        out.append('      <div class="feature-links">' + "".join(link_list(paper, "pill")) + '</div>')
        out.extend(['    </div>', '  </article>'])
    out.append('</div>')
    return "\n".join(out) + "\n"


# ---------------------------------------------------------------- full list

def render_paper(paper):
    cats = paper["_cats"]
    links = paper.get("links", {})
    search_text = " ".join([
        paper["title"], paper["_short"], paper["_author_text"], paper["conference"], paper["venue"],
        str(paper["year"]), " ".join(cats), paper.get("summary", ""), paper.get("blurb", ""),
        paper["_id"], " ".join(links.values()), " ".join(SEARCH_WORDS[c] for c in cats),
        ROLE_LABEL[paper["_role"]],
    ])
    output = [
        f'    <article class="pub" id="{escape(paper["_id"])}" data-categories="{" ".join(cats)}" '
        f'data-role="{paper["_role"]}" data-search="{escape(search_text)}">',
        f'      <p class="pub-venue">{mini_note(paper)}<span>{escape(paper["venue"])}</span></p>',
        '      <div class="pub-body">',
    ]
    heading = escape(paper["title"])
    if paper["_paper_url"]:
        heading = f'<a href="{url(paper["_paper_url"])}">{heading}</a>'
    if paper.get("new"):
        heading += ' <span class="pub-new">New</span>'
    output.extend([
        f'        <h4 class="pub-title">{heading}</h4>',
        f'        <p class="pub-authors">{paper["_author_html"]}</p>',
        '        <div class="pub-links">',
    ])
    output.extend("          " + item for item in link_list(paper, "pub-link"))
    if paper.get("summary"):
        output.extend([
            '          <details class="pub-more">',
            '            <summary>Overview</summary>',
            f'            <p>{escape(paper["summary"])}</p>',
            '          </details>',
        ])
    if paper.get("bibtex"):
        output.extend([
            '          <details class="pub-more pub-cite">',
            '            <summary>BibTeX</summary>',
            '            <div class="cite-panel">',
            f'              <pre><code>{escape(paper["bibtex"])}</code></pre>',
            '              <button class="copy-citation" type="button" hidden '
            f'aria-label="Copy BibTeX for {escape(paper["title"])}">Copy</button>',
            '            </div>',
            '          </details>',
        ])
    output.extend(['        </div>', '      </div>', '    </article>'])
    return "\n".join(output)


def render_list(papers):
    groups = OrderedDict()
    for paper in sorted(papers, key=lambda p: p["_year"], reverse=True):
        groups.setdefault(paper["_year"], []).append(paper)
    output = []
    for year, entries in groups.items():
        output.extend([
            f'<section class="year-group" data-year="{year}" aria-label="Publications from {year}">',
            f'  <h3 class="year-label">{year}</h3>',
            '  <div class="year-papers">',
        ])
        output.extend(render_paper(paper) for paper in entries)
        output.extend(['  </div>', '</section>'])
    return "\n".join(output) + "\n"


# ---------------------------------------------------------------- main

REGIONS = [
    ("DATA", render_data),
    ("SELECTED", render_selected),
    ("PUBLICATIONS", render_list),
]


def replace_region(source, name, fragment):
    start, end = f"<!-- {name}:START -->", f"<!-- {name}:END -->"
    if source.count(start) != 1 or source.count(end) != 1:
        raise ValueError(f"index.html must contain exactly one pair of {name} markers.")
    before, tail = source.split(start, 1)
    _, after = tail.split(end, 1)
    return before + start + "\n" + fragment + end + after


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument(
        "--output", type=Path, metavar="PATH",
        help="write the HTML fragments to PATH, without changing index.html",
    )
    args = parser.parse_args()
    try:
        papers = prepare(json.loads((ROOT / "assets" / "publications.json").read_text(encoding="utf-8")))
        fragments = [(name, render(papers)) for name, render in REGIONS]
        if args.output:
            args.output.write_text(
                "".join(f"<!-- {name} -->\n{fragment}" for name, fragment in fragments), encoding="utf-8")
            destination = args.output
        else:
            destination = ROOT / "index.html"
            source = destination.read_text(encoding="utf-8")
            for name, fragment in fragments:
                source = replace_region(source, name, fragment)
            destination.write_text(source, encoding="utf-8")
        print(f"Rendered {len(papers)} publications into {destination}")
    except (OSError, ValueError, KeyError, TypeError) as error:
        print(f"Publication render failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
