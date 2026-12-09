import { useEffect } from "react";

const DEFAULT_IMAGE = "https://tradealphazone.com/og-image.jpg";

const DEFAULT_KEYWORDS =
  "Trade Alpha Zone, Trading Academy, Trading Education, Trading Courses, Trading Mentor, Trading Community";

const useSEO = ({
  title,
  description,
  canonical,
  keywords = DEFAULT_KEYWORDS,
  image = DEFAULT_IMAGE,
}) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    const setMeta = (attribute, value, content) => {
      if (!content) return;

      let element = document.head.querySelector(
        `meta[${attribute}="${value}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // --------------------------
    // Basic SEO
    // --------------------------

    setMeta("name", "description", description);
    setMeta("name", "keywords", keywords);
    setMeta(
      "name",
      "robots",
      "index, follow, max-image-preview:large"
    );
    setMeta("name", "author", "Trade Alpha Zone");
    setMeta("name", "theme-color", "#010413");

    // --------------------------
    // Open Graph
    // --------------------------

    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Trade Alpha Zone");
    setMeta("property", "og:locale", "en_US");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:alt", title);

    // --------------------------
    // Twitter
    // --------------------------

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
    setMeta("name", "twitter:url", canonical);

    // --------------------------
    // Canonical
    // --------------------------

    let canonicalLink = document.querySelector(
      "link[rel='canonical']"
    );

    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }

    canonicalLink.setAttribute("href", canonical);

  }, [title, description, canonical, keywords, image]);
};

export default useSEO;