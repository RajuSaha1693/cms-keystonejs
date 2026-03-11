import { Lists } from "./../node_modules/.keystone/types";
import { list } from "@keystone-6/core";
import { allowAll } from "@keystone-6/core/access";
import { relationship, select, text, timestamp } from "@keystone-6/core/fields";
import { document } from "@keystone-6/fields-document";
export const Component: Lists.Component = list({
  access: allowAll,
  fields: {
    name: text({ validation: { isRequired: true }, isIndexed: "unique" }),
    sections: relationship({
      ref: "ReusableSection.component",
      many: true,
    }),
  },
});
export const Button: Lists.Button = list({
  access: allowAll,
  fields: {
    name: text({ validation: { isRequired: true } }),
    type: select({
      options: [
        { label: "Primary", value: "primary" },
        { label: "Secondary", value: "secondary" },
        { label: "Tertiary", value: "tertiary" },
      ],
      defaultValue: "primary",
    }),
    text: text({ validation: { isRequired: true } }),
    action: text(),
    sections: relationship({
      ref: "ReusableSection.button",
      many: true,
    }),
    sectionGroups: relationship({
      ref: "ReusableSection.buttonGroup",
      many: true,
    }),
    usedFor: relationship({
      ref: "TestimonialCard.button",
      many: true,
    }),
  },
  hooks: {
    beforeOperation: async ({ operation, item, context }) => {
      if (operation === "delete") {
        const usedInSections = await context.query.ReusableSection.findMany({
          where: {
            OR: [
              { button: { id: { equals: item.id } } },
              { buttonGroup: { some: { id: { equals: item.id } } } },
            ],
          },
          query: "id",
        });

        if (usedInSections.length > 0) {
          throw new Error(
            "This button is used in sections and cannot be deleted.",
          );
        }
      }
    },
  },
});
export const ReusableSection: Lists.ReusableSection = list({
  access: allowAll,
  fields: {
    name: text({ validation: { isRequired: true } }),
    page: relationship({
      ref: "Page.pageSections",
    }),
    component: relationship({
      ref: "Component.sections",
    }),
    title: text(),
    description: document({
      formatting: true,
      links: true,
      dividers: true,
    }),
    image: relationship({
      ref: "Media",
    }),
    backgroundImage: relationship({
      ref: "Media",
    }),
    button: relationship({
      ref: "Button.sections",
    }),
    buttonLink: text(),
    buttonGroup: relationship({
      ref: "Button.sectionGroups",
      many: true,
      ui: {
        displayMode: "cards",
        cardFields: ["text", "type"],
        inlineCreate: { fields: ["name", "text", "type", "action"] },
        inlineEdit: { fields: ["name", "text", "type", "action"] },
      },
    }),
    status: select({
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
      defaultValue: "draft",
      ui: {
        displayMode: "segmented-control",
      },
    }),

    publishedAt: timestamp(),
  },
});
