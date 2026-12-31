import { useEffect } from "react";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_LOCALE,
  DEFAULT_TITLE,
  SITE_NAME,
  getAbsoluteUrl,
  getHomeStructuredData,
} from "@/lib/seo";

export type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  structuredData?: unknown;
  // App Store id ("6779862851") → iOS Smart App Banner on this page.
  appleAppId?: string;
};

function setMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

function setLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    document.head.appendChild(element);
  }

  element.href = href;
}

// Set by the pre-renderer (entry-server.tsx) to capture the page's head tags.
let ssrCollector: ((props: SeoProps) => void) | null = null;
export function collectSeo(collector: typeof ssrCollector) {
  ssrCollector = collector;
}

export default function Seo(props: SeoProps) {
  const {
    title = DEFAULT_TITLE,
    description = DEFAULT_DESCRIPTION,
    path = "/",
    image = DEFAULT_OG_IMAGE,
    imageAlt = DEFAULT_OG_IMAGE_ALT,
    noindex = false,
    structuredData,
  } = props;

  ssrCollector?.(props);

  useEffect(() => {
    const absoluteUrl = getAbsoluteUrl(path);
    const absoluteImage = getAbsoluteUrl(image);

    document.title = title;

    setMeta('meta[name="description"]', {
      name: "description",
      content: description,
    });
    setMeta('meta[name="robots"]', {
      name: "robots",
      content: noindex ? "noindex, nofollow" : "index, follow",
    });
    setMeta('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
    setMeta('meta[property="og:locale"]', {
      property: "og:locale",
      content: DEFAULT_OG_LOCALE,
    });
    setMeta('meta[property="og:site_name"]', {
      property: "og:site_name",
      content: SITE_NAME,
    });
    setMeta('meta[property="og:title"]', {
      property: "og:title",
      content: title,
    });
    setMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    setMeta('meta[property="og:url"]', {
      property: "og:url",
      content: absoluteUrl,
    });
    setMeta('meta[property="og:image"]', {
      property: "og:image",
      content: absoluteImage,
    });
    setMeta('meta[property="og:image:alt"]', {
      property: "og:image:alt",
      content: imageAlt,
    });
    setMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    setMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: title,
    });
    setMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
    setMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: absoluteImage,
    });

    setLink("canonical", absoluteUrl);

    const banner = document.head.querySelector('meta[name="apple-itunes-app"]');
    if (props.appleAppId) {
      setMeta('meta[name="apple-itunes-app"]', {
        name: "apple-itunes-app",
        content: `app-id=${props.appleAppId}, app-argument=${absoluteUrl}`,
      });
    } else {
      banner?.remove();
    }

    let script = document.head.querySelector<HTMLScriptElement>(
      'script[data-seo-structured-data="true"]'
    );

    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seoStructuredData = "true";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(
      structuredData ?? getHomeStructuredData(),
      null,
      0
    );
  }, [description, image, imageAlt, noindex, path, structuredData, title, props.appleAppId]);

  return null;
}
