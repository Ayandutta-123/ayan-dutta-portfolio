import { defineType, defineField } from "sanity";

export const about = defineType({
  name: "about",
  title: "About",
  type: "document",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "paragraphs",
      title: "Paragraphs",
      type: "array",
      of: [{ type: "text" }],
    }),
    defineField({
      name: "frontendTools",
      title: "Frontend Tools",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "backendTools",
      title: "Backend Tools",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "uiLibraries",
      title: "UI Libraries",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "songsNote",
      title: "Songs Section Note",
      type: "string",
    }),
  ],
});
