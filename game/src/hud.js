// Frame, panels, markers and overlays. The cover shot has to read at a
// glance when shrunk, so the counter, the rings and the clock are big.

import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { sceneOf, remaining, hintDiff, sceneSeconds } from './state.js';

export const W = 1280, H = 800;
export const PANEL_W = 600, PANEL_H = 560;
export const PANELS = [
  { x: 24, y: 112, label: 'THE POSTCARD' },
  { x: 656, y: 112, label: 'THE COPY' },
];

const INK = '#f4ead2', DIM = '#c9b896', BG = '#1c1611', CARD = '#2a211a';
const GOLD = '#e8a33d', GREEN = '#7fc97f', RED = '#e06a4f';

export function modeLabel(g) {
  if (g.playMode === 'daily') return 'DAILY POSTCARD';
  if (g.playMode === 'mastery') return 'MASTERY · NO HINTS · ×1.5';
  return '12-POSTCARD CAMPAIGN';
}

export function buttons(g) {
  const list = [
    { id: 'hint', x: 836, y: 700, w: 128, h: 52, label: g.playMode === 'mastery' ? 'NO HINTS' : 'HINT  (H)' },
    { id: 'lens', x: 972, y: 700, w: 122, h: 52, label: g.magnifier ? 'LENS ON' : 'LENS  (M)' },
    { id: 'mode', x: 1102, y: 700, w: 154, h: 52, label: `MODE: ${g.playMode.toUpperCase()}` },
  ];
  SCENES.forEach((s, i) => {
    list.push({ id: `scene-${i}`, x: 24 + i * 67, y: 700, w: 62, h: 52, label: `${i + 1}` });
  });
  if (g.mode === 'cleared') list.push({ id: 'next', x: 520, y: 560, w: 240, h: 58, label: 'NEXT POSTCARD' });
  if (g.mode === 'timedout') list.push({ id: 'retry', x: 520, y: 560, w: 240, h: 58, label: 'HUNT AGAIN' });
  if (g.mode === 'campaign') list.push({ id: 'again', x: 520, y: 620, w: 240, h: 58, label: 'PLAY AGAIN' });
  if (g.mode === 'dailyDone') list.push({ id: 'again', x: 520, y: 560, w: 240, h: 58, label: 'CAMPAIGN' });
  return list;
}

function roundRect(c, x, y, w, h, r, fill, stroke) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
}

function text(c, str, x, y, size, col, align = 'left', bold = true) {
  c.fillStyle = col;
  c.font = `${bold ? 'bold ' : ''}${size}px Georgia, serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

function clockText(seconds) {
  const s = Math.ceil(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function drawFrame(c, g, panelCanvases) {
  c.fillStyle = BG;
  c.fillRect(0, 0, W, H);
  // header
  text(c, 'SECOND LOOK', 24, 30, 32, INK);
  text(c, `${g.scene + 1} of ${SCENES.length} · ${sceneOf(g).name} · ${sceneOf(g).grade}`, 24, 62, 20, DIM);
  text(c, modeLabel(g), 24, 85, 14, GOLD);
  const left = remaining(g);
  roundRect(c, 452, 14, 376, 76, 14, CARD, GOLD);
  text(c, left === 1 ? '1 STILL HIDING' : `${left} STILL HIDING`, 640, 44, 36, GOLD, 'center');
  const total = sceneOf(g).diffs.length;
  for (let i = 0; i < total; i++) {
    c.beginPath();
    c.arc(640 - (total - 1) * 15 + i * 30, 74, 8, 0, Math.PI * 2);
    c.fillStyle = i < g.found.size ? GREEN : 'rgba(244,234,210,0.22)';
    c.fill();
  }
  text(c, `SCORE ${g.score}`, 1256, 34, 27, INK, 'right');
  const urgent = g.timeLeft <= 20 && g.mode === 'hunt';
  text(c, clockText(g.timeLeft), 1256, 63, 27, urgent ? RED : DIM, 'right');
  text(c, `${TOTAL_DIFFS} differences in twelve postcards`, 1256, 88, 14, DIM, 'right', false);
  // time bar across the top of the panels
  const frac = Math.max(0, g.timeLeft / sceneSeconds(g));
  roundRect(c, 24, 98, 1232, 8, 4, 'rgba(244,234,210,0.14)');
  roundRect(c, 24, 98, 1232 * frac, 8, 4, urgent ? RED : GOLD);
  // panels
  PANELS.forEach((panel, side) => {
    c.save();
    roundRect(c, panel.x - 4, panel.y - 4, PANEL_W + 8, PANEL_H + 8, 12, '#efe3c8');
    c.beginPath();
    c.roundRect(panel.x, panel.y, PANEL_W, PANEL_H, 8);
    c.clip();
    c.drawImage(panelCanvases[side], panel.x, panel.y);
    drawMarkers(c, g, panel, side);
    c.restore();
    roundRect(c, panel.x + 14, panel.y + 12, 168, 32, 8, 'rgba(20,16,12,0.78)');
    text(c, panel.label, panel.x + 98, panel.y + 29, 17, INK, 'center');
  });
  if (g.blinking && g.blinkMeter > 0) {
    roundRect(c, 540, 122, 200, 38, 10, 'rgba(20,16,12,0.85)', GOLD);
    text(c, 'BLINK COMPARE', 640, 142, 19, GOLD, 'center');
  }
  drawMagnifier(c, g, panelCanvases);
  drawBottom(c, g);
  if (g.mode !== 'hunt') drawOverlay(c, g);
}

function drawMarkers(c, g, panel, side) {
  const scene = sceneOf(g);
  // hint quadrant glow, then the dashed ring
  const hint = hintDiff(g);
  if (hint && g.hintStage >= 1 && g.mode === 'hunt') {
    const qx = hint.x < PANEL_W / 2 ? 0 : PANEL_W / 2;
    const qy = hint.y < PANEL_H / 2 ? 0 : PANEL_H / 2;
    c.fillStyle = 'rgba(232,163,61,0.16)';
    c.fillRect(panel.x + qx, panel.y + qy, PANEL_W / 2, PANEL_H / 2);
    c.strokeStyle = 'rgba(232,163,61,0.75)'; c.lineWidth = 3;
    c.strokeRect(panel.x + qx + 3, panel.y + qy + 3, PANEL_W / 2 - 6, PANEL_H / 2 - 6);
  }
  if (hint && g.hintStage >= 2 && g.mode === 'hunt') {
    c.strokeStyle = GOLD; c.lineWidth = 4;
    c.setLineDash([12, 9]);
    c.beginPath();
    c.arc(panel.x + hint.x, panel.y + hint.y, hint.r + 14 + Math.sin(g.t * 5) * 4, 0, Math.PI * 2);
    c.stroke();
    c.setLineDash([]);
  }
  // found rings on both pictures
  for (const diff of scene.diffs) {
    const found = g.found.has(diff.id);
    if (!found && g.mode !== 'timedout') continue;
    const x = panel.x + diff.x, y = panel.y + diff.y;
    if (found) {
      c.strokeStyle = '#1c1611'; c.lineWidth = 9;
      c.beginPath(); c.arc(x, y, diff.r * 0.72, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = GREEN; c.lineWidth = 5;
      c.beginPath(); c.arc(x, y, diff.r * 0.72, 0, Math.PI * 2); c.stroke();
      text(c, '✓', x, y - diff.r * 0.72, 24, GREEN, 'center');
    } else {
      c.strokeStyle = RED; c.lineWidth = 4;
      c.setLineDash([10, 8]);
      c.beginPath(); c.arc(x, y, diff.r * 0.72, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
    }
  }
  // find burst and miss ripple
  for (const m of g.marks) {
    const age = g.t - m.at;
    const x = panel.x + m.x, y = panel.y + m.y;
    c.globalAlpha = Math.max(0, 1 - age / 1.2);
    c.strokeStyle = '#ffe9a8'; c.lineWidth = 4;
    c.beginPath(); c.arc(x, y, 24 + age * 46, 0, Math.PI * 2); c.stroke();
    if (side === m.side) text(c, `+${m.points}`, x, y - 44 - age * 26, 26, '#ffe9a8', 'center');
    c.globalAlpha = 1;
  }
  for (const m of g.misses) {
    if (m.side !== side) continue;
    const age = g.t - m.at;
    const x = panel.x + m.x, y = panel.y + m.y;
    c.globalAlpha = Math.max(0, 1 - age / 0.9);
    c.strokeStyle = RED; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 14, y - 14); c.lineTo(x + 14, y + 14);
    c.moveTo(x + 14, y - 14); c.lineTo(x - 14, y + 14);
    c.stroke();
    c.globalAlpha = 1;
  }
  // keyboard crosshair
  if (g.cursor.side === side && g.mode === 'hunt' && !g.mouse) {
    const x = panel.x + g.cursor.x, y = panel.y + g.cursor.y;
    c.strokeStyle = GOLD; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, 22, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(x - 30, y); c.lineTo(x - 10, y);
    c.moveTo(x + 10, y); c.lineTo(x + 30, y);
    c.moveTo(x, y - 30); c.lineTo(x, y - 10);
    c.moveTo(x, y + 10); c.lineTo(x, y + 30);
    c.stroke();
  }
}

function drawMagnifier(c, g, panelCanvases) {
  if (!g.magnifier || !g.mouse || g.mode !== 'hunt') return;
  const { x, y } = g.mouse;
  const side = x >= PANELS[1].x ? 1 : 0;
  const panel = PANELS[side];
  const px = x - panel.x, py = y - panel.y;
  if (px < 0 || py < 0 || px > PANEL_W || py > PANEL_H) return;
  const R = 96, zoom = 2.1;
  c.save();
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.clip();
  c.fillStyle = '#efe3c8';
  c.fillRect(x - R, y - R, R * 2, R * 2);
  c.drawImage(panelCanvases[side],
    px - R / zoom, py - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
    x - R, y - R, R * 2, R * 2);
  c.restore();
  c.strokeStyle = GOLD; c.lineWidth = 5;
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#8a6238'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x + R * 0.72, y + R * 0.72);
  c.lineTo(x + R * 1.18, y + R * 1.18);
  c.stroke();
}

function drawBottom(c, g) {
  const msg = g.t < g.messageUntil ? g.message : sceneOf(g).blurb;
  text(c, msg, 24, 688, 20, INK);
  if (g.streak >= 2) text(c, `STREAK ×${g.streak}`, 1256, 688, 20, GOLD, 'right');
  // blink meter
  text(c, 'BLINK', 852, 688, 16, DIM, 'right');
  roundRect(c, 862, 681, 86, 14, 7, 'rgba(244,234,210,0.16)');
  roundRect(c, 862, 681, 86 * Math.min(1, g.blinkMeter / 8), 14, 7, GOLD);
  for (const b of buttons(g)) {
    if (b.id === 'next' || b.id === 'retry' || b.id === 'again') continue;
    const sceneIndex = b.id.startsWith('scene-') ? Number(b.id.slice(6)) : -1;
    const locked = sceneIndex >= g.unlocked;
    const active = sceneIndex === g.scene;
    roundRect(c, b.x, b.y, b.w, b.h, 10, active ? '#4a3826' : CARD, active ? GOLD : 'rgba(244,234,210,0.25)');
    if (sceneIndex >= 0) {
      const stars = g.results[sceneIndex]?.stars || 0;
      text(c, `${sceneIndex + 1}`, b.x + b.w / 2, b.y + 18, 20, locked ? DIM : INK, 'center');
      text(c, locked ? 'locked' : stars ? '★'.repeat(stars) + '☆'.repeat(3 - stars)
        : `${SCENES[sceneIndex].diffs.length} diffs`,
        b.x + b.w / 2, b.y + 40, 13, stars ? GOLD : DIM, 'center');
    } else {
      text(c, b.label, b.x + b.w / 2, b.y + b.h / 2, b.id === 'mode' ? 16 : 18, INK, 'center');
    }
  }
  text(c, 'Click either picture to ring a difference · hold SPACE to blink-compare · H hint · M lens · D cycles campaign / daily / mastery · arrows + Enter work too',
    640, 776, 15, DIM, 'center', false);
}

function drawOverlay(c, g) {
  c.fillStyle = 'rgba(16,12,9,0.62)';
  c.fillRect(0, 100, W, 590);
  const tall = g.mode === 'campaign';
  roundRect(c, tall ? 230 : 340, tall ? 130 : 210, tall ? 820 : 600, tall ? 560 : 430, 18, CARD, GOLD);
  if (g.mode === 'cleared') {
    const r = g.results[g.scene];
    text(c, 'POSTCARD CLEARED', 640, 262, 38, GOLD, 'center');
    text(c, '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars), 640, 312, 40, GOLD, 'center');
    text(c, `${r.diffs} differences · ${clockText(r.secondsLeft)} to spare · ${r.wrong} wrong · ${r.hints} hints`,
      640, 362, 22, INK, 'center');
    text(c, `Time bonus +${r.bonus} · Score ${g.score}`, 640, 402, 22, DIM, 'center');
    text(c, `Next: ${SCENES[g.scene + 1].name}, ${SCENES[g.scene + 1].diffs.length} differences.`,
      640, 452, 21, INK, 'center');
  } else if (g.mode === 'timedout') {
    text(c, 'TIME', 640, 262, 44, RED, 'center');
    text(c, `${remaining(g)} still hiding, ringed in red.`, 640, 322, 24, INK, 'center');
    text(c, 'Study them a second. They will move house, not town.', 640, 368, 20, DIM, 'center', false);
    text(c, `Score ${g.score} · best streak ×${Math.max(g.bestStreak, 1)}`, 640, 420, 21, INK, 'center');
  } else if (g.mode === 'dailyDone') {
    const r = g.results[g.scene];
    text(c, 'DAILY POSTCARD DONE', 640, 262, 38, GOLD, 'center');
    text(c, '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars), 640, 312, 40, GOLD, 'center');
    text(c, `${r.name} · ${r.diffs} differences · ${clockText(r.secondsLeft)} to spare`,
      640, 362, 22, INK, 'center');
    text(c, `Time bonus +${r.bonus} · Score ${g.score} · a new postcard tomorrow`,
      640, 402, 21, DIM, 'center');
  } else {
    text(c, 'ALL TWELVE POSTCARDS', 640, 182, 38, GOLD, 'center');
    text(c, `${TOTAL_DIFFS} differences found · score ${g.score}`, 640, 226, 23, INK, 'center');
    g.results.forEach((r, i) => {
      if (!r) return;
      const colX = i < 6 ? 272 : 662;
      const rowY = 278 + (i % 6) * 44;
      text(c, `${i + 1}. ${r.name}`, colX, rowY, 19, INK);
      text(c, '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars), colX + 228, rowY, 19, GOLD);
      text(c, `${clockText(r.secondsLeft)} left`, colX + 360, rowY, 17, DIM, 'right');
    });
    const stars = g.results.reduce((n, r) => n + (r?.stars || 0), 0);
    text(c, stars >= 32 ? 'Eyes like a lighthouse keeper.' : stars >= 22 ? 'Sharp. The cat is impressed.' : 'Cleared, with the cat\'s help.',
      640, 566, 22, GOLD, 'center');
  }
  for (const b of buttons(g)) {
    if (!['next', 'retry', 'again'].includes(b.id)) continue;
    roundRect(c, b.x, b.y, b.w, b.h, 12, GOLD);
    text(c, b.label, b.x + b.w / 2, b.y + b.h / 2, 21, '#241a10', 'center');
  }
}
