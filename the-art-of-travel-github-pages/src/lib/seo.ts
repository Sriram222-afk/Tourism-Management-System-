export const pageMeta = (title: string, description: string) => [
  { title: `${title} — The Art of Travel` },
  { name: "description", content: description },
  { property: "og:title", content: `${title} — The Art of Travel` },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];
