import { defineType, defineField } from "sanity";

export const hero = defineType({
  name: "hero",
  title: "Hero",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      description: 'Shown as large hero title, e.g. "Ayan Dutta"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "profileImage",
      title: "Profile Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "leftText",
      title: "Left Bottom Text",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "companyName",
      title: "Company Name (linked)",
      type: "string",
    }),
    defineField({
      name: "companyUrl",
      title: "Company URL",
      type: "url",
    }),
    defineField({
      name: "rightText",
      title: "Right Bottom Text",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "bookCallUrl",
      title: "Book a Call URL",
      type: "url",
    }),
  ],
});
