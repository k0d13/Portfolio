import type { Article, Graph, Person, Thing, WithContext } from "schema-dts";
import type { CollectionEntry } from "astro:content";

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kodie Morgan",
  url: `${import.meta.env.SITE_URL}`,
} satisfies WithContext<Person>;

export function getArticleSchema(post: CollectionEntry<"posts">) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.data.title,
    url: `${import.meta.env.SITE_URL}/posts/${post.id}`,
    description: post.data.description,
    datePublished: post.data.date.toISOString(),
    publisher: personSchema,
    author: personSchema,
  } satisfies WithContext<Article>;
}

export function getGraph(schemas: WithContext<Thing>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  } satisfies Graph;
}
