const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'image');

// OGPサイズ
const WIDTH = 1200;
const HEIGHT = 630;

function generateOGP(count) {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');

  // 背景
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // タイトル
  ctx.fillStyle = '#333';
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('井川ハイツ計算機', WIDTH / 2, 100);

  // メイン数値
  ctx.fillStyle = '#e74c3c';
  ctx.font = 'bold 180px sans-serif';
  ctx.fillText(`${count}`, WIDTH / 2, 350);

  // 単位
  ctx.fillStyle = '#333';
  ctx.font = 'bold 60px sans-serif';
  ctx.fillText('井川ハイツ分', WIDTH / 2, 450);

  // サブテキスト
  ctx.fillStyle = '#666';
  ctx.font = '36px sans-serif';
  ctx.fillText('の買い物をしてしまいました...', WIDTH / 2, 550);

  return canvas.toBuffer('image/png');
}

// 0.1から100まで0.1刻みで生成
console.log('OGP画像を生成中...');

for (let i = 1; i <= 1000; i++) {
  const count = (i / 10).toFixed(1);
  const buffer = generateOGP(count);
  const filename = `${count}.png`;
  fs.writeFileSync(path.join(OUTPUT_DIR, filename), buffer);

  if (i % 100 === 0) {
    console.log(`${i}/1000 完了`);
  }
}

console.log('完了！ imageフォルダに1000枚の画像を生成しました');
