import type { CameraAngle } from '@objection-git/core';

export const STAGE_W = 320;
export const STAGE_H = 180;

function fillPx(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawWoodPaneling(
  ctx: CanvasRenderingContext2D,
  yStart: number,
  height: number,
  base: string,
  dark: string,
  highlight: string,
) {
  fillPx(ctx, 0, yStart, STAGE_W, height, base);
  for (let x = 0; x < STAGE_W; x += 20) {
    fillPx(ctx, x, yStart, 1, height, dark);
    fillPx(ctx, x + 1, yStart, 1, height, highlight);
    // Inner framed wood molding
    fillPx(ctx, x + 4, yStart + 6, 12, height - 12, dark);
    fillPx(ctx, x + 5, yStart + 7, 10, height - 14, base);
    fillPx(ctx, x + 5, yStart + 7, 10, 1, highlight);
  }
  fillPx(ctx, 0, yStart, STAGE_W, 3, highlight);
  fillPx(ctx, 0, yStart + 3, STAGE_W, 2, dark);
}

function drawSpectatorSilhouettes(ctx: CanvasRenderingContext2D, baseY: number, tick: number, excited: boolean) {
  const row1 = '#1a1524';
  const row2 = '#282038';
  for (let i = 0; i < 14; i++) {
    const bob = excited ? Math.round(Math.sin(tick * 0.25 + i * 1.4) * 1.6) : Math.round(Math.sin(tick * 0.05 + i) * 0.5);
    const x = i * 24 + 4;
    // Back row heads & shoulders
    fillPx(ctx, x + 3, baseY - 12 + bob, 8, 8, row1);
    fillPx(ctx, x, baseY - 4 + bob, 14, 12, row1);
  }
  for (let i = 0; i < 12; i++) {
    const bob = excited ? Math.round(Math.cos(tick * 0.28 + i * 1.7) * 1.8) : 0;
    const x = i * 28 + 10;
    // Front row heads & shoulders
    fillPx(ctx, x + 4, baseY - 6 + bob, 10, 9, row2);
    fillPx(ctx, x, baseY + 3 + bob, 18, 15, row2);
  }
}

export function drawSpeedlines(
  ctx: CanvasRenderingContext2D,
  tick: number,
  palette: 'blue' | 'crimson' = 'blue',
) {
  const bg = palette === 'blue' ? '#0b2566' : '#4a0b1a';
  const mid = palette === 'blue' ? '#1d4ed8' : '#b91c1c';
  const bright = palette === 'blue' ? '#93c5fd' : '#fca5a5';
  const white = '#ffffff';

  fillPx(ctx, 0, 0, STAGE_W, STAGE_H, bg);

  for (let i = 0; i < 42; i++) {
    const y = (i * 5 + ((i * 13) % 7)) % STAGE_H;
    const speed = 14 + (i % 5) * 6;
    const len = 60 + ((i * 29) % 130);
    const x = ((tick * speed + i * 73) % (STAGE_W + len)) - len;
    const color = i % 5 === 0 ? white : i % 2 === 0 ? bright : mid;
    const h = i % 7 === 0 ? 3 : i % 3 === 0 ? 2 : 1;
    fillPx(ctx, x, y, len, h, color);
  }
}

export function drawCourtroomBackground(
  ctx: CanvasRenderingContext2D,
  camera: CameraAngle,
  tick: number,
  speedlines: boolean,
  speedlinePalette: 'blue' | 'crimson',
) {
  if (speedlines) {
    drawSpeedlines(ctx, tick, speedlinePalette);
    return;
  }

  if (camera === 'defense') {
    // Upper courtroom cream wall & stained vertical windows
    fillPx(ctx, 0, 0, STAGE_W, 82, '#28233a');
    fillPx(ctx, 0, 0, STAGE_W, 12, '#181426');

    // Warm arched courtroom windows on left
    for (const wx of [18, 62, 236, 278]) {
      fillPx(ctx, wx, 16, 26, 54, '#13111f');
      fillPx(ctx, wx + 2, 18, 22, 50, '#44588a');
      fillPx(ctx, wx + 2, 18, 22, 14, '#6682bd');
      fillPx(ctx, wx + 12, 18, 2, 50, '#13111f');
      fillPx(ctx, wx + 2, 40, 22, 2, '#13111f');
      // Subtle sunbeam glow
      ctx.fillStyle = 'rgba(254, 240, 138, 0.08)';
      ctx.beginPath();
      ctx.moveTo(wx + 2, 68);
      ctx.lineTo(wx + 24, 68);
      ctx.lineTo(wx + 48, 145);
      ctx.lineTo(wx + 12, 145);
      ctx.closePath();
      ctx.fill();
    }

    // Center pillar + court banner
    fillPx(ctx, 138, 12, 44, 72, '#3d2820');
    fillPx(ctx, 142, 12, 36, 72, '#5a3a2d');
    fillPx(ctx, 145, 16, 30, 64, '#1e3a8a');
    fillPx(ctx, 147, 18, 26, 60, '#1d4ed8');
    // Gold emblem on banner
    fillPx(ctx, 158, 30, 4, 24, '#fbbf24');
    fillPx(ctx, 151, 36, 18, 3, '#fbbf24');
    fillPx(ctx, 151, 39, 4, 6, '#f59e0b');
    fillPx(ctx, 165, 39, 4, 6, '#f59e0b');

    // Lower oak wainscoting
    drawWoodPaneling(ctx, 78, 72, '#6b3f2b', '#472719', '#8a553c');
    // Subtle spectator barrier rail
    fillPx(ctx, 0, 134, STAGE_W, 8, '#381e14');
    fillPx(ctx, 0, 135, STAGE_W, 2, '#9a6347');
    return;
  }

  if (camera === 'prosecutor') {
    // Darker, dramatic mahogany & crimson chamber for Prosecutor
    fillPx(ctx, 0, 0, STAGE_W, 82, '#221421');
    fillPx(ctx, 0, 0, STAGE_W, 12, '#140b14');

    // Crimson wall draperies
    for (const dx of [12, 262]) {
      fillPx(ctx, dx, 12, 46, 72, '#5c1424');
      for (let f = 0; f < 44; f += 8) {
        fillPx(ctx, dx + f, 12, 3, 72, '#7f1d32');
        fillPx(ctx, dx + f + 3, 12, 2, 72, '#3e0c18');
      }
      fillPx(ctx, dx, 12, 46, 4, '#d97706');
    }

    // Marble court columns
    for (const cx of [74, 224]) {
      fillPx(ctx, cx, 12, 20, 72, '#473647');
      fillPx(ctx, cx + 3, 12, 6, 72, '#634d63');
      fillPx(ctx, cx + 14, 12, 4, 72, '#2d202d');
      fillPx(ctx, cx - 2, 12, 24, 5, '#7c647c');
      fillPx(ctx, cx - 2, 76, 24, 5, '#2d202d');
    }

    // Center dark wall crest
    fillPx(ctx, 146, 24, 28, 34, '#361926');
    fillPx(ctx, 148, 26, 24, 30, '#4f1e2f');
    fillPx(ctx, 158, 30, 4, 20, '#f59e0b');
    fillPx(ctx, 152, 36, 16, 3, '#f59e0b');

    drawWoodPaneling(ctx, 78, 72, '#572822', '#381713', '#7a3b32');
    fillPx(ctx, 0, 134, STAGE_W, 8, '#2b1210');
    fillPx(ctx, 0, 135, STAGE_W, 2, '#8b453b');
    return;
  }

  if (camera === 'judge') {
    // Grand dark walnut judicial alcove
    fillPx(ctx, 0, 0, STAGE_W, 138, '#261812');
    // Vertical carved wooden arches
    for (let x = 0; x < STAGE_W; x += 32) {
      fillPx(ctx, x, 0, 4, 136, '#3b2419');
      fillPx(ctx, x + 4, 0, 2, 136, '#1a0f0a');
    }
    // Red velvet backdrop behind Judge
    fillPx(ctx, 88, 0, 144, 128, '#4a1019');
    for (let x = 92; x < 230; x += 12) {
      fillPx(ctx, x, 0, 4, 128, '#661824');
    }
    // Gold framing around velvet
    fillPx(ctx, 84, 0, 5, 130, '#d97706');
    fillPx(ctx, 231, 0, 5, 130, '#d97706');
    fillPx(ctx, 86, 0, 2, 130, '#fde047');
    fillPx(ctx, 233, 0, 2, 130, '#fde047');

    // Giant golden Scales of Code Justice above Judge
    fillPx(ctx, 157, 10, 6, 34, '#eab308');
    fillPx(ctx, 159, 10, 2, 34, '#fef08a');
    fillPx(ctx, 128, 18, 64, 4, '#eab308');
    fillPx(ctx, 128, 18, 64, 2, '#fef08a');
    // Left scale pan
    fillPx(ctx, 132, 22, 2, 10, '#ca8a04');
    fillPx(ctx, 124, 32, 18, 4, '#facc15');
    fillPx(ctx, 126, 36, 14, 2, '#b45309');
    // Right scale pan
    fillPx(ctx, 186, 22, 2, 10, '#ca8a04');
    fillPx(ctx, 178, 32, 18, 4, '#facc15');
    fillPx(ctx, 180, 36, 14, 2, '#b45309');
    return;
  }

  // Witness / Wide view — packed courtroom gallery + dramatic spotlight
  fillPx(ctx, 0, 0, STAGE_W, 140, '#1e192b');
  drawWoodPaneling(ctx, 12, 66, '#5c3726', '#3c2115', '#784a34');
  // Gallery floor & silhouettes
  fillPx(ctx, 0, 78, STAGE_W, 64, '#13101d');
  drawSpectatorSilhouettes(ctx, 102, tick, camera === 'witness');

  // Overhead witness spotlight cone
  ctx.fillStyle = 'rgba(254, 249, 195, 0.09)';
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(192, 0);
  ctx.lineTo(234, 142);
  ctx.lineTo(86, 142);
  ctx.closePath();
  ctx.fill();
}

export function drawCourtroomDesk(
  ctx: CanvasRenderingContext2D,
  camera: CameraAngle,
  tick: number,
  slamOffsetY: number,
) {
  const y = 132 + slamOffsetY;

  if (camera === 'defense') {
    // Classic warm redwood defense bench
    fillPx(ctx, 0, y, STAGE_W, 6, '#a8643e');
    fillPx(ctx, 0, y + 1, STAGE_W, 2, '#d49063');
    fillPx(ctx, 0, y + 6, STAGE_W, 48, '#6e3a21');
    fillPx(ctx, 0, y + 6, STAGE_W, 3, '#4a2311');
    // Decorative recessed panels
    for (const px of [18, 108, 198]) {
      fillPx(ctx, px, y + 14, 76, 26, '#542a16');
      fillPx(ctx, px + 2, y + 16, 72, 22, '#7d4428');
    }
    // Legal papers & steaming coffee mug on desk!
    fillPx(ctx, 28, y - 4, 30, 5, '#e2e8f0');
    fillPx(ctx, 30, y - 6, 26, 3, '#f8fafc');
    // Coffee mug
    fillPx(ctx, 258, y - 10, 12, 11, '#f8fafc');
    fillPx(ctx, 260, y - 8, 8, 7, '#3b82f6');
    fillPx(ctx, 270, y - 8, 3, 6, '#e2e8f0');
    // Rising pixel steam
    const steamY = (tick >> 3) % 4;
    fillPx(ctx, 261, y - 14 - steamY, 2, 2, 'rgba(255,255,255,0.65)');
    fillPx(ctx, 265, y - 17 + steamY, 2, 2, 'rgba(255,255,255,0.45)');
    return;
  }

  if (camera === 'prosecutor') {
    // Dark crimson-stained mahogany prosecutor bench
    fillPx(ctx, 0, y, STAGE_W, 6, '#8f3d32');
    fillPx(ctx, 0, y + 1, STAGE_W, 2, '#bd5c4d');
    fillPx(ctx, 0, y + 6, STAGE_W, 48, '#4f1e1a');
    fillPx(ctx, 0, y + 6, STAGE_W, 3, '#33110e');
    for (const px of [24, 124, 224]) {
      fillPx(ctx, px, y + 14, 72, 26, '#3b1512');
      fillPx(ctx, px + 2, y + 16, 68, 22, '#632722');
    }
    // Red case dossier + gold emblem clasp
    fillPx(ctx, 240, y - 5, 34, 6, '#991b1b');
    fillPx(ctx, 242, y - 6, 30, 2, '#dc2626');
    fillPx(ctx, 254, y - 4, 6, 2, '#facc15');
    return;
  }

  if (camera === 'judge') {
    // Elevated grand judge bench
    const jy = 128 + slamOffsetY;
    fillPx(ctx, 0, jy, STAGE_W, 7, '#92542d');
    fillPx(ctx, 0, jy + 1, STAGE_W, 2, '#c77f4d');
    fillPx(ctx, 0, jy + 7, STAGE_W, 52, '#4d2815');
    fillPx(ctx, 0, jy + 7, STAGE_W, 3, '#2e160a');
    // Gold trim plaque center
    fillPx(ctx, 118, jy + 15, 84, 24, '#361a0c');
    fillPx(ctx, 120, jy + 17, 80, 20, '#61331a');
    fillPx(ctx, 124, jy + 21, 72, 12, '#ca8a04');
    fillPx(ctx, 126, jy + 23, 68, 8, '#4d2815');
    // Wooden sound block for gavel
    fillPx(ctx, 224, jy - 5, 24, 6, '#7c3f1e');
    fillPx(ctx, 226, jy - 6, 20, 2, '#b46539');
    return;
  }

  // Witness stand wooden rail
  const wy = 132 + slamOffsetY;
  fillPx(ctx, 48, wy, 224, 6, '#9c5a35');
  fillPx(ctx, 48, wy + 1, 224, 2, '#cc8456');
  fillPx(ctx, 56, wy + 6, 208, 44, '#5e321a');
  fillPx(ctx, 56, wy + 6, 208, 3, '#3b1d0d');
  // Microphone on witness stand
  fillPx(ctx, 157, wy - 12, 3, 13, '#64748b');
  fillPx(ctx, 154, wy - 16, 9, 6, '#cbd5e1');
  fillPx(ctx, 155, wy - 15, 7, 4, '#334155');
}
