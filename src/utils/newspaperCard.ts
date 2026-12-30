import type { GameEnding, GameStats } from '../types/game';

export interface NewspaperCardParams {
  playerName: string;
  ending: GameEnding;
  stats: GameStats;
  siteUrl?: string;
}

export function isSecretEnding(endingId: string): boolean {
  return endingId === 'ending-tavern';
}

export function sanitizePlayerName(rawName: string): string {
  const cleaned = rawName.trim().replace(/\s+/g, ' ');
  return cleaned ? cleaned.slice(0, 40) : 'Kovács József';
}

export function buildNewspaperHeadline(
  rawName: string,
  endingTitle: string
): string {
  const name = sanitizePlayerName(rawName);
  const lowerTitle = endingTitle.charAt(0).toLocaleLowerCase('hu-HU') + endingTitle.slice(1);
  return `${name}, ${lowerTitle}`;
}

export function buildNewspaperShareText({
  playerName,
  ending,
  stats,
  siteUrl,
}: NewspaperCardParams): string {
  const headline = buildNewspaperHeadline(playerName, ending.title);
  const secretTag = isSecretEnding(ending.id)
    ? ' (Titkos befejezés: 1 / 243 útvonal!)'
    : '';
  const urlLine = siteUrl ? `\n${siteUrl}` : '';
  return [
    `PESTI HÍRLAP — 1912`,
    `${headline}${secretTag}`,
    `Alkalmazkodás: ${stats.adaptability}% · Céhes hírnév: ${stats.guildReputation}% · Vagyon: ${stats.money} korona`,
    `Te túlélted volna az automobilok megjelenését?${urlLine}`,
  ].join('\n');
}

export function buildFacebookShareUrl(url: string, quote: string): string {
  const params = new URLSearchParams({ u: url, quote });
  return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

export function renderNewspaperCanvas(
  params: NewspaperCardParams
): HTMLCanvasElement {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const { playerName, ending, stats } = params;
  const headline = buildNewspaperHeadline(playerName, ending.title);
  const secret = isSecretEnding(ending.id);

  // Aged newsprint background
  ctx.fillStyle = '#f5eee0';
  ctx.fillRect(0, 0, width, height);

  // Subtle paper vignette
  const grad = ctx.createRadialGradient(
    width / 2,
    height / 2,
    180,
    width / 2,
    height / 2,
    720
  );
  grad.addColorStop(0, 'rgba(255, 252, 245, 0.35)');
  grad.addColorStop(1, 'rgba(120, 88, 52, 0.14)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Double broadsheet frame
  ctx.strokeStyle = '#29221d';
  ctx.lineWidth = 3;
  ctx.strokeRect(30, 28, width - 60, height - 56);
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 38, width - 80, height - 76);

  // Masthead
  ctx.fillStyle = '#1c1917';
  ctx.textAlign = 'center';
  ctx.font = '700 54px "Playfair Display", Georgia, serif';
  ctx.fillText('PESTI HÍRLAP', width / 2, 108);

  // Masthead dateline rules
  ctx.strokeStyle = '#29221d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(72, 128);
  ctx.lineTo(width - 72, 128);
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(72, 160);
  ctx.lineTo(width - 72, 160);
  ctx.stroke();

  ctx.font = '500 16px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#4a4037';
  ctx.fillText(
    '1912. NOVEMBER 15.   ·   KÜLÖNKIADÁS   ·   ÁRA: 4 FILLÉR',
    width / 2,
    150
  );

  // Optional secret-ending stamp
  if (secret) {
    ctx.save();
    ctx.translate(width - 210, 210);
    ctx.rotate(0.08);
    ctx.strokeStyle = '#8f1d1d';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-122, -26, 244, 52);
    ctx.fillStyle = '#8f1d1d';
    ctx.font = '600 14px "IBM Plex Mono", monospace';
    ctx.fillText('TITKOS BEFEJEZÉS · 1/243', 0, 5);
    ctx.restore();
  }

  // Headline
  ctx.fillStyle = '#1c1917';
  ctx.font = '700 44px "Playfair Display", Georgia, serif';
  const headlineLines = wrapLines(ctx, headline, width - 190, 2);
  let y = headlineLines.length === 1 ? 250 : 230;
  for (const line of headlineLines) {
    ctx.fillText(line, width / 2, y);
    y += 52;
  }

  // Summary paragraph
  ctx.fillStyle = '#3f3832';
  ctx.font = '400 22px "Source Serif 4", Georgia, serif';
  const summaryLines = wrapLines(ctx, ending.summary, width - 220, 3);
  y += 16;
  for (const line of summaryLines) {
    ctx.fillText(line, width / 2, y);
    y += 32;
  }

  // Divider above stats
  const statsTop = 416;
  ctx.strokeStyle = '#b9ad99';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(96, statsTop);
  ctx.lineTo(width - 96, statsTop);
  ctx.stroke();

  // 3-column stat strip
  const columns = [
    { label: 'ALKALMAZKODÁS', value: `${stats.adaptability}%` },
    { label: 'CÉHES HÍRNÉV', value: `${stats.guildReputation}%` },
    { label: 'VAGYON', value: `${stats.money} korona` },
  ];
  const colW = (width - 192) / 3;
  columns.forEach((col, i) => {
    const cx = 96 + colW * i + colW / 2;
    if (i > 0) {
      ctx.strokeStyle = '#c8beaa';
      ctx.beginPath();
      ctx.moveTo(96 + colW * i, statsTop + 18);
      ctx.lineTo(96 + colW * i, statsTop + 98);
      ctx.stroke();
    }
    ctx.fillStyle = '#6c6155';
    ctx.font = '500 14px "IBM Plex Mono", monospace';
    ctx.fillText(col.label, cx, statsTop + 42);
    ctx.fillStyle = '#1c1917';
    ctx.font = '700 34px "Playfair Display", Georgia, serif';
    ctx.fillText(col.value, cx, statsTop + 86);
  });

  // Divider below stats
  ctx.strokeStyle = '#b9ad99';
  ctx.beginPath();
  ctx.moveTo(96, statsTop + 112);
  ctx.lineTo(width - 96, statsTop + 112);
  ctx.stroke();

  // Footer CTA
  ctx.fillStyle = '#5a4e43';
  ctx.font = 'italic 20px "Playfair Display", Georgia, serif';
  ctx.fillText(
    'Te túlélted volna az automobilok megjelenését?   ·   Archívum 1903',
    width / 2,
    568
  );

  return canvas;
}

export function downloadNewspaperPng(params: NewspaperCardParams): void {
  const canvas = renderNewspaperCanvas(params);
  const dataUrl = canvas.toDataURL('image/png');
  const slug = sanitizePlayerName(params.playerName)
    .toLocaleLowerCase('hu-HU')
    .replace(/[^a-z0-9áéíóöőúüű]+/gi, '-')
    .replace(/^-|-$/g, '') || 'kovacs-jozsef';
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `pesti-hirlap-1912-${slug}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
