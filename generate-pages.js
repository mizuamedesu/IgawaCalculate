const fs = require('fs');
const path = require('path');

// ホスティング先のURLに変更してください
const BASE_URL = 'https://igawa.mizuame.app';

const OUTPUT_DIR = path.join(__dirname, 'result');

const template = (count, imageFile, displayText) => `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${displayText}井川ハイツ分 - 井川ハイツ計算機</title>
  <meta property="og:title" content="${displayText}井川ハイツ分の買い物をしてしまいました...">
  <meta property="og:description" content="井川ハイツ計算機で計算しました">
  <meta property="og:image" content="${BASE_URL}/image/${imageFile}">
  <meta property="og:url" content="${BASE_URL}/result/${count}.html">
  <meta name="twitter:card" content="summary_large_image">
  <style>
    body {
      font-family: sans-serif;
      max-width: 400px;
      margin: 50px auto;
      padding: 20px;
      text-align: center;
    }
    h1 { font-size: 1.5rem; }
    .result {
      margin: 30px 0;
      font-size: 1.5rem;
    }
    .count {
      font-size: 3rem;
      color: #e74c3c;
      font-weight: bold;
    }
    a {
      display: inline-block;
      margin-top: 20px;
      padding: 10px 20px;
      background: #333;
      color: white;
      text-decoration: none;
      border-radius: 4px;
    }
  </style>
</head>
<body>
  <h1>井川ハイツ計算機</h1>
  <div class="result">
    <div class="count">${displayText}</div>
    井川ハイツ分の買い物をしてしまいました...
  </div>
  <a href="${BASE_URL}/">自分も計算する</a>
</body>
</html>`;

// resultディレクトリ作成
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR);
}

console.log('結果ページを生成中...');

// 0.1〜100.0
for (let i = 1; i <= 1000; i++) {
  const count = (i / 10).toFixed(1);
  const html = template(count, `${count}.png`, count);
  fs.writeFileSync(path.join(OUTPUT_DIR, `${count}.html`), html);

  if (i % 100 === 0) {
    console.log(`${i}/1001 完了`);
  }
}

// 100以上
const over100Html = template('over100', 'over100.png', '100以上');
fs.writeFileSync(path.join(OUTPUT_DIR, 'over100.html'), over100Html);

console.log('1001/1001 完了');
console.log('完了！ resultフォルダに1001枚のHTMLを生成しました');
