import { Lists } from "./../node_modules/.keystone/types";
import { list } from "@keystone-6/core";
import { allowAll } from "@keystone-6/core/access";
import { relationship, text } from "@keystone-6/core/fields";

export const MetaData: Lists.MetaData = list({
  access: allowAll,
  graphql: {
    plural: "metaDatas",
  },

  fields: {
    name: text({ validation: { isRequired: true } }),
    seoTitle: text({ validation: { isRequired: true } }),
    seoDescription: text({
      ui: {
        displayMode: "textarea",
      },
    }),
    slug: text(),
    ogTitle: text(),
    ogDescription: text({
      ui: {
        displayMode: "textarea",
      },
    }),
    ogImage: text(),
    page: relationship({
      ref: "Page.metaData",
    }),
  },
});
