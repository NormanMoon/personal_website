export default {
  layout: "post.njk",
  type: "videos",
  permalink: (data) => `/videos/${data.page.fileSlug}/`,
};
