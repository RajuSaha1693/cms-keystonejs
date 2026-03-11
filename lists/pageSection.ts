import { Lists } from "./../node_modules/.keystone/types";
import { list } from "@keystone-6/core";
import { allowAll } from "@keystone-6/core/access";
import { text, relationship } from "@keystone-6/core/fields";

export const PageSection: Lists.PageSection = list({
  access: allowAll,
  fields: {
    order: text(),
    page: relationship({
      ref: "Page.sections",
    }),
    hero: relationship({
      ref: "HeroSection.section",
    }),

    feature: relationship({
      ref: "FeatureSection.section",
    }),

    testimonial: relationship({
      ref: "TestimonialSection.section",
    }),
  },
});
