import { cache } from "react";
import sanitizeHtml from "sanitize-html";

export interface ArticleHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  content: string;
  image: string | null;
  is_published: boolean;
  created_at: string;
  updated_at?: string | null;
  headings: ArticleHeading[];
}

type ArticleResult =
  | { status: "ok"; article: Article }
  | { status: "missing" }
  | { status: "error" };

const API_BASE = "https://api.narjin.ir/landing/article";

function sanitizeArticleContent(content: string): string {
  return sanitizeHtml(content, {
    allowedTags: [
      "div", "p", "h2", "h3",
      "strong", "b", "em", "i", "u",
      "ul", "ol", "li",
      "a", "blockquote",
      "figure", "figcaption",
      "img", "table", "thead", "tbody",
      "tr", "th", "td",
      "span", "br", "hr"
    ],
    allowedAttributes: {
      "*": ["dir", "lang", "style"],
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"]
    },
    allowedStyles: {
      "*": {
        "font-family": [/^[a-zA-Z0-9\s,'"-]+$/],
        "color": [/^#[0-9a-fA-F]{3,8}$/, /^rgb\([0-9,\s%]+\)$/],
        "background": [/^#[0-9a-fA-F]{3,8}$/, /^rgb\([0-9,\s%]+\)$/],
        "background-color": [/^#[0-9a-fA-F]{3,8}$/, /^rgb\([0-9,\s%]+\)$/],
        "font-size": [/^[0-9.]+(px|rem|em|%)$/],
        "font-weight": [/^(normal|bold|[1-9]00)$/],
        "line-height": [/^[0-9.]+(px|rem|em|%)?$/],
        "text-align": [/^(left|right|center|justify)$/],
        "margin": [/^[0-9.\s]+(px|rem|em|%)?$/],
        "margin-top": [/^[0-9.]+(px|rem|em|%)?$/],
        "margin-bottom": [/^[0-9.]+(px|rem|em|%)?$/],
        "padding": [/^[0-9.\s]+(px|rem|em|%)?$/],
        "padding-right": [/^[0-9.]+(px|rem|em|%)?$/],
        "border-right": [/^[0-9px\s#A-Za-z().,-]+$/],
        "border-radius": [/^[0-9.]+(px|rem|em|%)?$/],
        "display": [/^(block|inline|inline-block|flex|none)$/]
      }
    },
    allowedSchemes: ["https", "mailto", "tel"],
    allowedSchemesByTag: {
      img: ["https"]
    },
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        rel: "noopener noreferrer"
      }, true)
    }
  });
}

function decodeHtmlEntities(value: string): string {
  const named: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " "
  };

  return value
    .replace(/&([a-z]+);/gi, (match, name: string) =>
      named[name.toLowerCase()] ?? match
    )
    .replace(/&#(\d+);/g, (_match, code: string) =>
      String.fromCodePoint(Number(code))
    )
    .replace(/&#x([0-9a-f]+);/gi, (_match, code: string) =>
      String.fromCodePoint(parseInt(code, 16))
    );
}

function addHeadingIds(html: string): {
  content: string;
  headings: ArticleHeading[];
} {
  const headings: ArticleHeading[] = [];
  let counter = 0;

  const content = html.replace(
    /<(h2|h3)([^>]*)>([\s\S]*?)<\/\1>/gi,
    (_match, tag: string, attributes: string, inner: string) => {
      const id = `article-section-${counter++}`;
      const text = decodeHtmlEntities(
        inner.replace(/<[^>]*>/g, "").trim()
      );

      headings.push({
        id,
        text,
        level: tag.toLowerCase() === "h2" ? 2 : 3
      });

      return `<${tag.toLowerCase()}${attributes} id="${id}">${inner}</${tag.toLowerCase()}>`;
    }
  );

  return { content, headings };
}

async function fetchArticle(slug: string): Promise<ArticleResult> {
  try {
    const response = await fetch(
      `${API_BASE}/${encodeURIComponent(slug)}/`,
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 60 }
      }
    );

    if (response.status === 404) {
      return { status: "missing" };
    }

    if (!response.ok) {
      console.error("Article API error:", response.status, slug);
      return { status: "error" };
    }

    const data = await response.json();

    if (
      !data ||
      typeof data !== "object" ||
      !data.id ||
      !data.title ||
      data.slug !== slug
    ) {
      return { status: "missing" };
    }

    if (data.is_published !== true) {
      return { status: "missing" };
    }

    const safeHtml = sanitizeArticleContent(
      typeof data.content === "string" ? data.content : ""
    );

    const { content, headings } = addHeadingIds(safeHtml);

    return {
      status: "ok",
      article: {
        id: data.id,
        title: data.title,
        slug: data.slug,
        meta_title: data.meta_title || data.title,
        meta_description: data.meta_description || "",
        content,
        image: data.image || null,
        is_published: true,
        created_at: data.created_at,
        updated_at: data.updated_at || null,
        headings
      }
    };
  } catch (error) {
    console.error("Article fetch failed:", slug, error);
    return { status: "error" };
  }
}

export const getArticle = cache(fetchArticle);


export type ArticleListItem = Pick<
  Article,
  | "id"
  | "title"
  | "slug"
  | "meta_title"
  | "meta_description"
  | "content"
  | "image"
  | "is_published"
  | "created_at"
>;

const ARTICLES_LIST_API = "https://api.narjin.ir/landing/article/";

export const fetchArticles = cache(
  async (): Promise<ArticleListItem[] | null> => {
    try {
      const response = await fetch(ARTICLES_LIST_API, {
        headers: { Accept: "application/json" },
        next: { revalidate: 60 },
      });

      if (!response.ok) {
        console.error("Articles list API error:", response.status);
        return null;
      }

      const data = await response.json();

      const items = Array.isArray(data)
        ? data
        : Array.isArray(data?.results)
          ? data.results
          : null;

      if (!items) {
        console.error("Invalid articles list API response");
        return null;
      }

      return items
        .filter(
          (item: Record<string, unknown>) =>
            item &&
            typeof item === "object" &&
            item.is_published !== false &&
            typeof item.slug === "string" &&
            typeof item.title === "string"
        )
        .map((item: Record<string, unknown>) => ({
          id: Number(item.id),
          title: item.title as string,
          slug: item.slug as string,
          meta_title:
            typeof item.meta_title === "string"
              ? item.meta_title
              : (item.title as string),
          meta_description:
            typeof item.meta_description === "string"
              ? item.meta_description
              : "",
          content: typeof item.content === "string" ? item.content : "",
          image: typeof item.image === "string" ? item.image : null,
          is_published: item.is_published !== false,
          created_at:
            typeof item.created_at === "string" ? item.created_at : "",
        }));
    } catch (error) {
      console.error("Articles list fetch failed:", error);
      return null;
    }
  }
);
