export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Serve /slug/ pages for /slug, so demo links can be short.
    if (!url.pathname.endsWith("/") && !url.pathname.includes(".")) {
      url.pathname += "/";
      return Response.redirect(url.toString(), 308);
    }

    return env.ASSETS.fetch(request);
  },
};
