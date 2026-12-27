export default {
  layout: "post.njk",
  type: "art",
  permalink: (data) => `/art/${data.page.fileSlug}/`,
};
