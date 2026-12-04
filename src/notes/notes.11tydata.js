// Every post in src/notes uses the post layout at /notes/<file name>/. The index and the feed set their own.
export default {
  layout: 'post.njk',
  permalink: '/notes/{{ page.fileSlug }}/',
  ogType: 'article',
  eleventyComputed: {
    metaTitle: (data) => (data.dek ? `${data.title} | Notes from PASI` : data.metaTitle),
  },
};
