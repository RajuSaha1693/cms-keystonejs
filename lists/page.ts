import { Lists } from "./../node_modules/.keystone/types";
import { list } from "@keystone-6/core";
import { allowAll } from "@keystone-6/core/access";
import { text, relationship } from "@keystone-6/core/fields";

export const Page: Lists.Page = list({
  access: allowAll,
  fields: {
    title: text({ validation: { isRequired: true } }),
    metaData: relationship({
      ref: "MetaData.page",
    }),
    slug: text({ isIndexed: "unique" }),
    sections: relationship({
      ref: "PageSection.page",
      many: true,
    }),
    pageSections: relationship({
      ref: "ReusableSection.page",
      many: true,
    }),
  },
});
