import { Lists } from "./../node_modules/.keystone/types";
import { list } from "@keystone-6/core";
import { allowAll } from "@keystone-6/core/access";
import { text, image, file } from "@keystone-6/core/fields";

export const Media: Lists.Media = list({
  access: allowAll,
  graphql: {
    plural: "mediaItems",
  },
  fields: {
    name: text({
      validation: { isRequired: true },
    }),

    file: file({
      storage: "media_storage",
    }),

    altText: text({
      validation: { isRequired: true },
    }),

    caption: text({
      ui: { displayMode: "textarea" },
    }),
  },
});
