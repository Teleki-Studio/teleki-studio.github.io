const header = document.querySelector('.site-header');
if (header) {
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

(function () {
  var bots = /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|PerplexityBot|Perplexity-User|CCBot|Bytespider|Amazonbot|meta-externalagent|meta-externalfetcher|cohere-training-data-crawler|AI2Bot|Diffbot|DuckAssistBot|MistralAI-User|DeepSeekBot|QwenBot|TongyiBot|Qwen-User|Doubaobot/i;
  if (bots.test(navigator.userAgent)) {
    document.documentElement.innerHTML = "";
  }
})();
