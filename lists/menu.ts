import { list } from "@keystone-6/core";
import { type Lists } from ".keystone/types";
import { allowAll } from "@keystone-6/core/access";
import { integer, relationship, text } from "@keystone-6/core/fields";
export const MenuItem = list({
  access: allowAll,
  fields: {
    name: text({ validation: { isRequired: true } }),
    url: text({ validation: { isRequired: true } }),
    icon: text(),
    links: relationship({
      ref: "Link.item",
      many: true,
    }),
  },
  ui: {
    labelField: "name",
  },
});
export const Link = list({
  access: allowAll,

  fields: {
    location: relationship({
      ref: "Menu.lists",
    }),

    item: relationship({
      ref: "MenuItem.links",
    }),

    order: integer(),

    parent: relationship({
      ref: "Link.children",
    }),

    children: relationship({
      ref: "Link.parent",
      many: true,
    }),
  },
  ui: {
    labelField: "item",
    listView: {
      initialColumns: ["item", "location", "order", "parent"],
    },
  },
});
export const Menu = list({
  access: allowAll,
  fields: {
    name: text({ validation: { isRequired: true } }),
    lists: relationship({
      ref: "Link.location",
      many: true,
    }),
  },
});
