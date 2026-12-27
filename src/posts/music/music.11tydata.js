export default {
  layout: "post.njk",
  type: "music",
  permalink: (data) => `/music/${data.page.fileSlug}/`,
};
