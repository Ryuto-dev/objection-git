import type { PoseType, SpeakerRole } from '@objection-git/core';

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawSweatDrops(ctx: CanvasRenderingContext2D, cx: number, cy: number, tick: number) {
  const dropOffset = (tick >> 2) % 8;
  const positions = [
    { x: cx - 25, y: cy - 30 + dropOffset },
    { x: cx + 23, y: cy - 22 + ((dropOffset + 4) % 8) },
    { x: cx + 29, y: cy - 38 + ((dropOffset + 2) % 8) },
  ];
  for (const pos of positions) {
    px(ctx, pos.x, pos.y - 3, 2, 2, '#38bdf8');
    px(ctx, pos.x - 1, pos.y - 1, 4, 4, '#0ea5e9');
    px(ctx, pos.x, pos.y, 2, 2, '#e0f2fe');
  }
}

function drawShockSparks(ctx: CanvasRenderingContext2D, cx: number, cy: number, tick: number) {
  const flicker = (tick >> 1) % 2 === 0;
  const c1 = flicker ? '#fef08a' : '#ffffff';
  const c2 = flicker ? '#ef4444' : '#f97316';
  px(ctx, cx - 42, cy - 42, 10, 3, c1);
  px(ctx, cx - 36, cy - 39, 8, 3, c2);
  px(ctx, cx + 32, cy - 44, 10, 3, c1);
  px(ctx, cx + 28, cy - 40, 8, 3, c2);
  px(ctx, cx - 4, cy - 58, 3, 9, c1);
  px(ctx, cx + 4, cy - 56, 3, 8, c2);
}

/**
 * Draws a tapered anime-style pixel head instead of a raw rectangle.
 */
function drawTaperedFace(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outline: string,
  skinMid: string,
  skinDark: string,
  skinHi: string,
  facing: 'right' | 'left',
) {
  // Upper cranium & cheeks
  px(ctx, x - 18, y - 39, 36, 26, outline);
  px(ctx, x - 16, y - 37, 32, 24, skinMid);

  // Tapered lower jaw & chin
  px(ctx, x - 15, y - 13, 30, 6, outline);
  px(ctx, x - 13, y - 13, 26, 5, skinMid);
  px(ctx, x - 11, y - 7, 22, 4, outline);
  px(ctx, x - 9, y - 8, 18, 4, skinMid);
  px(ctx, x - 6, y - 3, 12, 3, outline);
  px(ctx, x - 5, y - 4, 10, 3, skinDark);

  // Directional face shading & cheek highlight
  if (facing === 'right') {
    px(ctx, x - 16, y - 37, 5, 24, skinDark);
    px(ctx, x - 13, y - 13, 4, 5, skinDark);
    px(ctx, x + 9, y - 35, 5, 18, skinHi);
    // Subtle pixel nose shadow
    px(ctx, x + 1, y - 18, 2, 5, skinDark);
    px(ctx, x + 2, y - 14, 2, 1, skinDark);
  } else {
    px(ctx, x + 11, y - 37, 5, 24, skinDark);
    px(ctx, x + 9, y - 13, 4, 5, skinDark);
    px(ctx, x - 14, y - 35, 5, 18, skinHi);
    px(ctx, x - 3, y - 18, 2, 5, skinDark);
    px(ctx, x - 4, y - 14, 2, 1, skinDark);
  }

  // Ears
  px(ctx, x - 20, y - 24, 3, 9, skinDark);
  px(ctx, x + 17, y - 24, 3, 9, skinMid);
}

/**
 * Defense Attorney — Vibe Wright (positioned left-of-center so right exhibit card never overlaps)
 */
function drawDefenseCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  pose: PoseType,
  isTalking: boolean,
  tick: number,
) {
  const breathe = pose === 'shocked' ? 0 : Math.round(Math.sin(tick * 0.08) * 1);
  const leanX = pose === 'pointing' ? 5 : pose === 'shocked' ? -7 : 0;
  const leanY = pose === 'desk_slam' ? 7 : pose === 'shocked' ? -3 : breathe;
  const x = cx + leanX;
  const y = cy + leanY;

  const outline = '#0f172a';
  const suitDark = '#172554';
  const suitMid = '#1d4ed8';
  const suitHi = '#3b82f6';
  const skinDark = '#d49a74';
  const skinMid = '#f4c6a4';
  const skinHi = '#fde0c8';
  const hairDark = '#0b1024';
  const hairMid = '#17224d';
  const hairHi = '#4765b8';

  // --- TORSO & SUIT ---
  px(ctx, x - 34, y + 6, 68, 52, outline);
  px(ctx, x - 32, y + 8, 64, 50, suitMid);
  px(ctx, x - 32, y + 8, 12, 48, suitDark);
  px(ctx, x + 22, y + 8, 10, 48, suitDark);
  px(ctx, x - 26, y + 8, 12, 6, suitHi);
  px(ctx, x + 14, y + 8, 12, 6, suitHi);

  // White dress shirt & angled lapels
  px(ctx, x - 10, y + 8, 20, 32, '#e2e8f0');
  px(ctx, x - 8, y + 8, 16, 28, '#ffffff');
  px(ctx, x - 16, y + 8, 7, 22, suitHi);
  px(ctx, x + 9, y + 8, 7, 22, suitHi);
  px(ctx, x - 12, y + 26, 6, 16, suitDark);
  px(ctx, x + 6, y + 26, 6, 16, suitDark);

  // Crimson tie
  px(ctx, x - 3, y + 11, 6, 6, '#991b1b');
  px(ctx, x - 2, y + 12, 4, 4, '#ef4444');
  px(ctx, x - 4, y + 17, 8, 24, '#dc2626');
  px(ctx, x - 2, y + 17, 3, 22, '#f87171');

  // Golden attorney badge on lapel
  px(ctx, x + 13, y + 19, 6, 6, '#b45309');
  px(ctx, x + 14, y + 20, 4, 4, '#fde047');

  // --- NECK & TAPERED HEAD ---
  px(ctx, x - 6, y - 3, 12, 13, skinDark);
  px(ctx, x - 4, y - 3, 8, 11, skinMid);
  drawTaperedFace(ctx, x, y, outline, skinMid, skinDark, skinHi, 'right');

  // --- SIGNATURE SPIKY HAIR ---
  px(ctx, x - 21, y - 47, 42, 17, hairDark);
  px(ctx, x - 19, y - 45, 38, 13, hairMid);
  // Swept back spikes pointing left
  px(ctx, x - 33, y - 43, 16, 7, hairDark);
  px(ctx, x - 30, y - 42, 13, 4, hairMid);
  px(ctx, x - 37, y - 33, 18, 7, hairDark);
  px(ctx, x - 34, y - 32, 14, 4, hairMid);
  px(ctx, x - 29, y - 23, 11, 5, hairDark);
  // Top spikes
  px(ctx, x - 15, y - 55, 13, 10, hairDark);
  px(ctx, x - 13, y - 53, 9, 8, hairMid);
  px(ctx, x - 3, y - 57, 15, 12, hairDark);
  px(ctx, x - 1, y - 55, 11, 9, hairMid);
  px(ctx, x + 10, y - 51, 11, 10, hairDark);
  // Crisp hair sheen
  px(ctx, x - 12, y - 44, 22, 3, hairHi);
  px(ctx, x - 24, y - 40, 8, 2, hairHi);
  // Front bangs framing forehead
  px(ctx, x - 15, y - 33, 5, 10, hairDark);
  px(ctx, x + 11, y - 33, 7, 11, hairDark);
  px(ctx, x - 3, y - 34, 4, 6, hairDark);

  // --- EYES & EYEBROWS ---
  const blink = !isTalking && pose === 'idle' && tick % 130 > 124;
  const eyeY = y - 23;

  if (pose === 'shocked') {
    px(ctx, x - 10, eyeY - 2, 8, 8, '#ffffff');
    px(ctx, x + 4, eyeY - 2, 8, 8, '#ffffff');
    px(ctx, x - 7, eyeY + 1, 3, 3, outline);
    px(ctx, x + 7, eyeY + 1, 3, 3, outline);
    px(ctx, x - 11, eyeY - 7, 9, 2, hairDark);
    px(ctx, x + 4, eyeY - 7, 9, 2, hairDark);
  } else if (blink) {
    px(ctx, x - 10, eyeY + 2, 8, 2, outline);
    px(ctx, x + 4, eyeY + 2, 8, 2, outline);
    px(ctx, x - 11, eyeY - 4, 9, 2, hairDark);
    px(ctx, x + 4, eyeY - 4, 9, 2, hairDark);
  } else {
    px(ctx, x - 10, eyeY, 8, 5, '#ffffff');
    px(ctx, x + 4, eyeY, 8, 5, '#ffffff');
    px(ctx, x - 10, eyeY, 8, 1, outline);
    px(ctx, x + 4, eyeY, 8, 1, outline);
    px(ctx, x - 7, eyeY + 1, 4, 4, '#1e293b');
    px(ctx, x + 7, eyeY + 1, 4, 4, '#1e293b');
    px(ctx, x - 6, eyeY + 1, 1, 2, '#ffffff');
    px(ctx, x + 8, eyeY + 1, 1, 2, '#ffffff');
    if (pose === 'sweating') {
      px(ctx, x - 11, eyeY - 5, 8, 2, hairDark);
      px(ctx, x + 5, eyeY - 5, 8, 2, hairDark);
    } else {
      px(ctx, x - 11, eyeY - 4, 8, 2, hairDark);
      px(ctx, x - 5, eyeY - 3, 3, 2, hairDark);
      px(ctx, x + 4, eyeY - 3, 3, 2, hairDark);
      px(ctx, x + 5, eyeY - 4, 8, 2, hairDark);
    }
  }

  // --- MOUTH ---
  const mouthOpen = isTalking && (tick >> 2) % 2 === 0;
  const mouthY = y - 10;
  if (pose === 'shocked' || pose === 'desk_slam') {
    px(ctx, x - 4, mouthY - 1, 10, 6, '#7f1d1d');
    px(ctx, x - 3, mouthY, 8, 2, '#ffffff');
  } else if (pose === 'sweating') {
    px(ctx, x - 4, mouthY + 1, 9, 3, '#9a3412');
    px(ctx, x - 3, mouthY + 2, 7, 1, '#ffffff');
  } else if (mouthOpen) {
    px(ctx, x - 3, mouthY, 8, 5, '#7f1d1d');
    px(ctx, x - 2, mouthY, 6, 1, '#ffffff');
  } else {
    px(ctx, x - 3, mouthY + 2, 8, 2, '#8c5338');
  }

  // --- DRAMATIC POSE ARMS ---
  if (pose === 'pointing') {
    px(ctx, x + 22, y + 6, 48, 16, outline);
    px(ctx, x + 24, y + 8, 44, 12, suitMid);
    px(ctx, x + 24, y + 8, 44, 3, suitHi);
    px(ctx, x + 64, y + 8, 6, 12, '#ffffff');
    px(ctx, x + 70, y + 6, 14, 14, outline);
    px(ctx, x + 71, y + 7, 12, 12, skinMid);
    px(ctx, x + 82, y + 7, 16, 6, outline);
    px(ctx, x + 82, y + 8, 14, 4, skinHi);
  } else if (pose === 'desk_slam') {
    px(ctx, x - 42, y + 26, 18, 22, outline);
    px(ctx, x - 40, y + 28, 14, 18, suitMid);
    px(ctx, x - 40, y + 42, 14, 8, skinMid);
    px(ctx, x + 24, y + 26, 18, 22, outline);
    px(ctx, x + 26, y + 28, 14, 18, suitMid);
    px(ctx, x + 26, y + 42, 14, 8, skinMid);
    px(ctx, x - 50, y + 40, 8, 3, '#fef08a');
    px(ctx, x + 44, y + 40, 8, 3, '#fef08a');
  }

  if (pose === 'sweating') drawSweatDrops(ctx, x, y, tick);
  if (pose === 'shocked') drawShockSparks(ctx, x, y, tick);
}

/**
 * Prosecutor — Lint Edgeworth (positioned right-of-center so left exhibit card never overlaps)
 */
function drawProsecutorCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  pose: PoseType,
  isTalking: boolean,
  tick: number,
) {
  const breathe = pose === 'shocked' ? 0 : Math.round(Math.sin(tick * 0.07) * 1);
  const leanX = pose === 'pointing' ? -5 : pose === 'shocked' ? 7 : 0;
  const leanY = pose === 'desk_slam' ? 7 : pose === 'shocked' ? -3 : breathe;
  const x = cx + leanX;
  const y = cy + leanY;

  const outline = '#120812';
  const suitDark = '#4c0519';
  const suitMid = '#881337';
  const suitHi = '#be123c';
  const skinDark = '#cda086';
  const skinMid = '#f2ccb4';
  const skinHi = '#ffe6d6';
  const hairDark = '#475569';
  const hairMid = '#94a3b8';
  const hairHi = '#e2e8f0';

  // --- TORSO & VELVET COAT ---
  px(ctx, x - 35, y + 6, 70, 52, outline);
  px(ctx, x - 33, y + 8, 66, 50, suitMid);
  px(ctx, x - 33, y + 8, 11, 48, suitDark);
  px(ctx, x + 22, y + 8, 11, 48, suitDark);
  px(ctx, x - 20, y + 8, 9, 32, suitHi);
  px(ctx, x + 11, y + 8, 9, 32, suitHi);
  px(ctx, x - 12, y + 8, 24, 34, '#1e1b2e');

  // Ruffled white aristocrat cravat
  px(ctx, x - 9, y + 9, 18, 26, '#cbd5e1');
  px(ctx, x - 7, y + 10, 14, 24, '#ffffff');
  px(ctx, x - 11, y + 15, 22, 6, '#f8fafc');
  px(ctx, x - 10, y + 22, 20, 6, '#e2e8f0');
  px(ctx, x - 6, y + 28, 12, 6, '#ffffff');
  px(ctx, x - 2, y + 12, 4, 4, '#ef4444');
  px(ctx, x - 1, y + 13, 2, 2, '#fca5a5');

  // --- NECK & TAPERED HEAD ---
  px(ctx, x - 6, y - 3, 12, 13, skinDark);
  px(ctx, x - 4, y - 3, 8, 11, skinMid);
  drawTaperedFace(ctx, x, y, outline, skinMid, skinDark, skinHi, 'left');

  // --- SLEEK SILVER-GRAY CENTER-PARTED HAIR ---
  px(ctx, x - 21, y - 49, 42, 17, outline);
  px(ctx, x - 19, y - 47, 38, 13, hairMid);
  px(ctx, x - 17, y - 47, 34, 4, hairHi);
  // Sweeping side locks framing face
  px(ctx, x - 23, y - 36, 9, 23, hairDark);
  px(ctx, x - 21, y - 36, 6, 20, hairMid);
  px(ctx, x + 14, y - 36, 9, 23, hairDark);
  px(ctx, x + 15, y - 36, 6, 20, hairMid);
  // Flared tips
  px(ctx, x - 25, y - 16, 6, 4, hairDark);
  px(ctx, x + 19, y - 16, 6, 4, hairDark);
  // Center bangs parting
  px(ctx, x - 13, y - 35, 11, 7, hairDark);
  px(ctx, x + 2, y - 35, 11, 7, hairDark);
  px(ctx, x - 11, y - 35, 8, 4, hairHi);
  px(ctx, x + 3, y - 35, 8, 4, hairHi);

  // --- SHARP EYES & COOL GAZE ---
  const blink = !isTalking && (pose === 'idle' || pose === 'smug') && tick % 150 > 144;
  const eyeY = y - 23;

  if (pose === 'shocked') {
    px(ctx, x - 11, eyeY - 2, 8, 8, '#ffffff');
    px(ctx, x + 3, eyeY - 2, 8, 8, '#ffffff');
    px(ctx, x - 8, eyeY + 1, 3, 3, outline);
    px(ctx, x + 6, eyeY + 1, 3, 3, outline);
    px(ctx, x - 12, eyeY - 6, 9, 2, hairDark);
    px(ctx, x + 3, eyeY - 6, 9, 2, hairDark);
  } else if (blink) {
    px(ctx, x - 11, eyeY + 2, 8, 2, outline);
    px(ctx, x + 3, eyeY + 2, 8, 2, outline);
  } else {
    px(ctx, x - 11, eyeY + 1, 8, 4, '#ffffff');
    px(ctx, x + 3, eyeY + 1, 8, 4, '#ffffff');
    px(ctx, x - 11, eyeY + 1, 8, 1, outline);
    px(ctx, x + 3, eyeY + 1, 8, 1, outline);
    px(ctx, x - 9, eyeY + 2, 4, 3, '#1e293b');
    px(ctx, x + 5, eyeY + 2, 4, 3, '#1e293b');
    px(ctx, x - 8, eyeY + 2, 1, 1, '#ffffff');
    px(ctx, x + 6, eyeY + 2, 1, 1, '#ffffff');
    px(ctx, x - 12, eyeY - 3, 9, 2, hairDark);
    px(ctx, x + 2, eyeY - 3, 9, 2, hairDark);
    if (pose === 'smug') {
      px(ctx, x + 4, eyeY - 5, 8, 2, hairDark);
    }
  }

  // --- MOUTH ---
  const mouthOpen = isTalking && (tick >> 2) % 2 === 0;
  const mouthY = y - 10;
  if (pose === 'shocked') {
    px(ctx, x - 5, mouthY - 1, 10, 6, '#7f1d1d');
    px(ctx, x - 4, mouthY, 8, 2, '#ffffff');
  } else if (pose === 'smug' && !mouthOpen) {
    px(ctx, x - 5, mouthY + 2, 8, 2, '#8c5338');
    px(ctx, x - 7, mouthY + 1, 3, 2, '#8c5338');
  } else if (mouthOpen) {
    px(ctx, x - 4, mouthY, 8, 5, '#7f1d1d');
    px(ctx, x - 3, mouthY, 6, 1, '#ffffff');
  } else {
    px(ctx, x - 4, mouthY + 2, 8, 2, '#8c5338');
  }

  // --- POSE ARMS ---
  if (pose === 'pointing') {
    px(ctx, x - 72, y + 6, 48, 16, outline);
    px(ctx, x - 70, y + 8, 44, 12, suitMid);
    px(ctx, x - 70, y + 8, 44, 3, suitHi);
    px(ctx, x - 74, y + 7, 7, 14, '#ffffff');
    px(ctx, x - 88, y + 6, 14, 14, outline);
    px(ctx, x - 87, y + 7, 12, 12, skinMid);
    px(ctx, x - 102, y + 7, 16, 6, outline);
    px(ctx, x - 100, y + 8, 14, 4, skinHi);
  } else if (pose === 'desk_slam') {
    px(ctx, x - 42, y + 26, 18, 22, outline);
    px(ctx, x - 40, y + 28, 14, 18, suitMid);
    px(ctx, x - 40, y + 42, 14, 8, skinMid);
    px(ctx, x + 24, y + 26, 18, 22, outline);
    px(ctx, x + 26, y + 28, 14, 18, suitMid);
    px(ctx, x + 26, y + 42, 14, 8, skinMid);
    px(ctx, x - 52, y + 40, 8, 3, '#fca5a5');
    px(ctx, x + 46, y + 40, 8, 3, '#fca5a5');
  } else if (pose === 'smug') {
    px(ctx, x - 30, y + 24, 60, 14, outline);
    px(ctx, x - 28, y + 26, 56, 10, suitDark);
    px(ctx, x - 26, y + 27, 52, 4, suitHi);
  }

  if (pose === 'sweating') drawSweatDrops(ctx, x, y, tick);
  if (pose === 'shocked') {
    drawShockSparks(ctx, x, y, tick);
    drawSweatDrops(ctx, x, y, tick);
  }
}

/**
 * The Honorable Judge Turing — Wise white-bearded pixel judge with keyboard gavel
 */
function drawJudgeCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  pose: PoseType,
  isTalking: boolean,
  tick: number,
) {
  const breathe = Math.round(Math.sin(tick * 0.06) * 1);
  const x = cx;
  const y = cy + breathe;

  const outline = '#09090b';
  const robeDark = '#18181b';
  const robeMid = '#27272a';
  const robeHi = '#3f3f46';
  const skinDark = '#d19877';
  const skinMid = '#f2c1a0';
  const beardDark = '#cbd5e1';
  const beardLight = '#f8fafc';

  // Judicial robe
  px(ctx, x - 42, y + 4, 84, 54, outline);
  px(ctx, x - 40, y + 6, 80, 52, robeMid);
  px(ctx, x - 40, y + 6, 14, 50, robeDark);
  px(ctx, x + 26, y + 6, 14, 50, robeDark);
  px(ctx, x - 12, y + 6, 24, 24, '#e2e8f0');
  px(ctx, x - 9, y + 8, 18, 20, '#ffffff');
  px(ctx, x - 24, y + 6, 6, 48, '#b45309');
  px(ctx, x + 18, y + 6, 6, 48, '#b45309');
  px(ctx, x - 23, y + 6, 3, 48, '#facc15');
  px(ctx, x + 19, y + 6, 3, 48, '#facc15');

  // Head & bald highlight
  px(ctx, x - 20, y - 44, 40, 40, outline);
  px(ctx, x - 18, y - 42, 36, 36, skinMid);
  px(ctx, x - 14, y - 41, 22, 8, '#fde2cd');
  px(ctx, x - 8, y - 40, 10, 4, '#ffffff');
  px(ctx, x - 22, y - 30, 6, 16, beardDark);
  px(ctx, x - 21, y - 29, 4, 12, beardLight);
  px(ctx, x + 16, y - 30, 6, 16, beardDark);
  px(ctx, x + 17, y - 29, 4, 12, beardLight);

  // Eyebrows
  const browY = pose === 'shocked' ? y - 31 : y - 27;
  px(ctx, x - 15, browY, 12, 4, beardLight);
  px(ctx, x + 3, browY, 12, 4, beardLight);
  px(ctx, x - 15, browY + 3, 12, 1, beardDark);
  px(ctx, x + 3, browY + 3, 12, 1, beardDark);

  // Gold round spectacles
  const eyeY = y - 22;
  px(ctx, x - 14, eyeY - 1, 10, 8, '#ca8a04');
  px(ctx, x + 4, eyeY - 1, 10, 8, '#ca8a04');
  px(ctx, x - 4, eyeY + 2, 8, 2, '#ca8a04');
  px(ctx, x - 12, eyeY + 1, 6, 5, '#e0f2fe');
  px(ctx, x + 6, eyeY + 1, 6, 5, '#e0f2fe');
  px(ctx, x - 10, eyeY + 2, 3, 3, outline);
  px(ctx, x + 7, eyeY + 2, 3, 3, outline);
  if (tick % 90 < 10) {
    px(ctx, x - 11, eyeY + 1, 2, 4, '#ffffff');
    px(ctx, x + 7, eyeY + 1, 2, 4, '#ffffff');
  }

  px(ctx, x - 3, y - 16, 6, 5, skinDark);

  // Magnificent white beard
  const beardDrop = isTalking && (tick >> 2) % 2 === 0 ? 2 : 0;
  px(ctx, x - 20, y - 12, 40, 24 + beardDrop, outline);
  px(ctx, x - 18, y - 11, 36, 22 + beardDrop, beardLight);
  px(ctx, x - 14, y + 6 + beardDrop, 28, 9, beardLight);
  px(ctx, x - 9, y + 12 + beardDrop, 18, 5, beardDark);
  px(ctx, x - 18, y - 11, 4, 18, beardDark);
  px(ctx, x + 14, y - 11, 4, 18, beardDark);

  if (isTalking && (tick >> 2) % 2 === 0) {
    px(ctx, x - 5, y - 7, 10, 5, '#7f1d1d');
  } else {
    px(ctx, x - 6, y - 6, 12, 2, beardDark);
  }

  if (pose === 'gavel') {
    const swing = (tick >> 2) % 4;
    const gy = swing < 2 ? y + 16 : y - 6;
    px(ctx, x + 32, gy + 8, 16, 22, robeHi);
    px(ctx, x + 36, gy + 4, 10, 9, skinMid);
    px(ctx, x + 42, gy - 14, 4, 24, '#92400e');
    px(ctx, x + 34, gy - 20, 22, 11, '#78350f');
    px(ctx, x + 36, gy - 19, 18, 4, '#d97706');
    px(ctx, x + 35, gy - 20, 3, 11, '#facc15');
    px(ctx, x + 52, gy - 20, 3, 11, '#facc15');
    if (swing < 2) {
      px(ctx, x + 28, gy + 26, 36, 3, '#fef08a');
      px(ctx, x + 22, gy + 22, 6, 3, '#facc15');
      px(ctx, x + 64, gy + 22, 6, 3, '#facc15');
    }
  }

  if (pose === 'shocked') drawShockSparks(ctx, x, y, tick);
}

/**
 * Witness — Git Blame (Hooded developer with cyber shades & nervous sweat)
 */
function drawWitnessCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  pose: PoseType,
  isTalking: boolean,
  tick: number,
) {
  const shiver = pose === 'sweating' || pose === 'shocked' ? ((tick >> 1) % 2 === 0 ? -1 : 1) : 0;
  const x = cx + shiver;
  const y = cy + Math.round(Math.sin(tick * 0.09) * 1);

  const outline = '#09090b';
  const hoodieDark = '#1e293b';
  const hoodieMid = '#334155';
  const hoodieHi = '#475569';
  const skinMid = '#f1c2a0';

  px(ctx, x - 34, y + 6, 68, 50, outline);
  px(ctx, x - 32, y + 8, 64, 48, hoodieMid);
  px(ctx, x - 32, y + 8, 12, 46, hoodieDark);
  px(ctx, x + 20, y + 8, 12, 46, hoodieDark);
  px(ctx, x - 7, y + 12, 2, 18, '#e2e8f0');
  px(ctx, x + 5, y + 12, 2, 18, '#e2e8f0');
  px(ctx, x - 14, y + 26, 14, 18, '#0f172a');
  px(ctx, x - 12, y + 28, 10, 14, '#22c55e');
  px(ctx, x - 10, y + 30, 6, 4, '#ffffff');

  px(ctx, x - 24, y - 46, 48, 52, outline);
  px(ctx, x - 22, y - 44, 44, 48, hoodieMid);
  px(ctx, x - 19, y - 42, 38, 6, hoodieHi);
  px(ctx, x - 17, y - 34, 34, 34, '#0f172a');
  px(ctx, x - 14, y - 30, 28, 28, skinMid);

  px(ctx, x - 15, y - 24, 30, 9, outline);
  px(ctx, x - 13, y - 23, 11, 7, '#09090b');
  px(ctx, x + 2, y - 23, 11, 7, '#09090b');
  const glint = (tick >> 3) % 6;
  px(ctx, x - 11 + glint, y - 21, 3, 2, '#4ade80');
  px(ctx, x + 4 + glint, y - 21, 3, 2, '#4ade80');

  const mouthOpen = isTalking && (tick >> 2) % 2 === 0;
  if (mouthOpen) {
    px(ctx, x - 4, y - 10, 8, 4, '#7f1d1d');
  } else {
    px(ctx, x - 5, y - 9, 10, 2, '#8c5338');
  }

  if (pose === 'sweating' || pose === 'shocked') {
    drawSweatDrops(ctx, x, y, tick);
  }
}

export function drawCharacterSprite(
  ctx: CanvasRenderingContext2D,
  speaker: SpeakerRole,
  pose: PoseType,
  isTalking: boolean,
  tick: number,
) {
  if (speaker === 'narrator') return;

  if (speaker === 'defense') {
    drawDefenseCharacter(ctx, 108, 84, pose, isTalking, tick);
  } else if (speaker === 'prosecutor') {
    drawProsecutorCharacter(ctx, 214, 84, pose, isTalking, tick);
  } else if (speaker === 'judge') {
    drawJudgeCharacter(ctx, 160, 82, pose, isTalking, tick);
  } else if (speaker === 'witness') {
    drawWitnessCharacter(ctx, 160, 86, pose, isTalking, tick);
  }
}
