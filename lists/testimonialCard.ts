import { list } from "@keystone-6/core";
import { allowAll } from "@keystone-6/core/access";
import { relationship, select, text } from "@keystone-6/core/fields";
import { document } from "@keystone-6/fields-document";
export const Contact = list({
  access: allowAll,

  ui: {
    labelField: "emailAddress",
  },

  fields: {
    phoneNumber: text(),

    emailAddress: text({
      validation: { isRequired: true },
      isIndexed: "unique",
    }),

    linkedIn: text(),
    instagram: text(),
    facebook: text(),

    testimonials: relationship({
      ref: "TestimonialCard.contact",
      many: true,
    }),
  },
});
export const TestimonialCard = list({
  access: allowAll,

  ui: {
    labelField: "name",
  },

  fields: {
    name: text({
      validation: { isRequired: true },
    }),

    cardType: select({
      options: [
        { label: "Customer", value: "customer" },
        { label: "Partner", value: "partner" },
        { label: "Employee", value: "employee" },
      ],
      defaultValue: "customer",
    }),

    designation: text(),

    companyName: text(),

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
      ref: "Button.usedFor",
    }),
    buttonLink: text(),

    contact: relationship({
      ref: "Contact.testimonials",
    }),
  },
});
