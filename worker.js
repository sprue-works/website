export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "bot.sprue.works" && url.pathname === "/") {
      url.pathname = "/bot/";
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
