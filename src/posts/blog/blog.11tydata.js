export default {
  layout: "post.njk",
  type: "blog",
  permalink: (data) => `/blog/${data.page.fileSlug}/`,
};
