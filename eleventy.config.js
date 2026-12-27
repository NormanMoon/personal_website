import markdownIt from "markdown-it";

const md = markdownIt({ html: true, linkify: true });

export default function (eleventyConfig) {
  eleventyConfig.ignores.add("src/admin/**"); // copied as-is below
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/uploads": "uploads", "src/admin": "admin" });

  // All posts, newest first (powers the menu page).
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/**/*.md").sort((a, b) => b.date - a.date)
  );
  for (const type of ["art", "music", "videos", "tech", "blog"]) {
    eleventyConfig.addCollection(type, (api) =>
      api.getFilteredByGlob(`src/posts/${type}/*.md`).sort((a, b) => b.date - a.date)
    );
  }

  // Every blog topic in use, A-Z (one page each at /blog/topic/<name>/).
  eleventyConfig.addCollection("blogTopics", (api) => {
    const all = api.getFilteredByGlob("src/posts/blog/*.md").flatMap((p) => p.data.topics || []);
    return [...new Set(all.map((t) => String(t).trim().toLowerCase()).filter(Boolean))].sort();
  });
  eleventyConfig.addFilter("withTopic", (posts, topic) =>
    posts.filter((p) => (p.data.topics || []).some((t) => String(t).trim().toLowerCase() === topic))
  );

  // Turns editor text (markdown) into HTML, e.g. for the welcome message.
  eleventyConfig.addFilter("md", (text) => md.render(text || ""));
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("ymd", (d) => new Date(d).toISOString().slice(0, 10));

  // Accepts youtube.com/watch?v=, youtu.be/, /shorts/, /embed/ links.
  eleventyConfig.addFilter("youtubeId", (url) => {
    if (!url) return "";
    const m = String(url).match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
    return m ? m[1] : "";
  });

  // Plain markdown: post text is never treated as template code.
  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false };
}
