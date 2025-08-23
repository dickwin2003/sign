import type { MetaFunction } from "@remix-run/cloudflare";

export const createMetaTags = (
  title: string,
  description: string,
  keywords: string,
  siteName: string,
  path: string = "/"
): ReturnType<MetaFunction> => {
  const baseUrl = "https://pooclouds.uk";
  
  return [
    { title: `${title} | ${siteName}` },
    { name: "description", content: description },
    { name: "keywords", content: keywords },
    { property: "og:title", content: `${title} | ${siteName}` },
    { property: "og:description", content: description },
    { property: "og:url", content: `${baseUrl}${path}` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: `${title} | ${siteName}` },
    { name: "twitter:description", content: description },
  ];
};
