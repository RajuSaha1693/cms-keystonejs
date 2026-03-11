import { Lists } from "./../node_modules/.keystone/types";
import { list } from "@keystone-6/core";
import { allowAll } from "@keystone-6/core/access";
import { text, relationship } from "@keystone-6/core/fields";

export const FeatureSection: Lists.FeatureSection = list({
  access: allowAll,
  fields: {
    title: text(),
    subtitle: text(),
    image: text(),
    section: relationship({
      ref: "PageSection.feature",
    }),
  },
});
