import { list } from "@keystone-6/core";
import { allowAll } from "@keystone-6/core/access";
import { text } from "@keystone-6/core/fields";
import { document } from "@keystone-6/fields-document";

export const Card = list({
  access: allowAll,
  fields: {
    name: text({ validation: { isRequired: true } }),
    cardType: text(),
    title: text({}),
    description: document({
      formatting: true,
      links: true,
      dividers: true,
    }),
    image: text(),
    backgroundImage: text(),
    button: text(),
    buttonLink: text(),
  },
});
