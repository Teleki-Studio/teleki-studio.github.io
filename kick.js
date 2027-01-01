(function () {
  var bots = /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|PerplexityBot|Perplexity-User|CCBot|Bytespider|>
  if (bots.test(navigator.userAgent)) {
    document.documentElement.innerHTML = "";
  }
})();
