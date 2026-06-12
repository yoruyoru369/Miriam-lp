const typographyTargets = document.querySelectorAll(
  "p, h1, h2, h3, blockquote, li, dd, summary, .small-title > span, .small-title > strong, .mobile-sticky"
);

const protectedPhrases = [
  "プレスリリースです。",
  "プレスリリース作成講座",
  "プレスリリース",
  "ニュースの価値を",
  "取材には至りません",
  "取材する側",
  "取材される側",
  "取材につながる",
  "取材したい",
  "取材の依頼",
  "テレビや新聞",
  "「知られていないこと」",
  "知られていないこと",
  "知られる存在",
  "あなたの存在が",
  "届いていない",
  "正しく評価されていない",
  "印象が残っていない",
  "選ばれる理由",
  "無料で申し込む",
  "席を確保する"
];

const escapePattern = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const phrasePattern = protectedPhrases
  .sort((a, b) => b.length - a.length)
  .map(escapePattern)
  .join("|");
const protectedPattern = new RegExp(
  `(${phrasePattern})`,
  "gu"
);

typographyTargets.forEach((element) => {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let node;

  while ((node = walker.nextNode())) {
    if (!node.textContent.trim()) continue;
    if (node.parentElement?.closest(".no-orphan, script, style, input, button")) continue;
    textNodes.push(node);
  }

  textNodes.forEach((textNode) => {
    const text = textNode.textContent;
    const nodePattern = new RegExp(protectedPattern.source, protectedPattern.flags);
    const matches = [...text.matchAll(nodePattern)];
    if (!matches.length) return;

    const fragment = document.createDocumentFragment();
    let cursor = 0;

    matches.forEach((match) => {
      const index = match.index ?? 0;
      fragment.append(text.slice(cursor, index));

      const protectedText = document.createElement("span");
      protectedText.className = "no-orphan";
      protectedText.textContent = match[0];
      fragment.append(protectedText);

      cursor = index + match[0].length;
    });

    fragment.append(text.slice(cursor));
    textNode.replaceWith(fragment);
  });
});
