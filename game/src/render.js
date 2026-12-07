// Render: every scene is painted on one canvas — dusk sky, sea, rocks, the
// lighthouse, the study, the lamp room — with Wren the keeper standing in it.
// No image files: gradients, shapes and light do all the painting.
import { PALETTE, STAGE } from './config.js';

function sky(ctx, top, mid, low) {
  const g = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(0.8, low);
  g.addColorStop(1, '#2a1e33');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
}

function stars(ctx, count, seed) {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  ctx.fillStyle = '#fff8e0';
  for (let i = 0; i < count; i += 1) {
    const x = rnd() * STAGE.width;
    const y = rnd() * 300;
    const r = rnd() * 1.6 + 0.4;
    ctx.globalAlpha = 0.35 + rnd() * 0.6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function moon(ctx, x, y) {
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath();
  ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e2d3ac';
  ctx.beginPath();
  ctx.arc(x - 10, y - 6, 7, 0, Math.PI * 2);
  ctx.arc(x + 8, y + 10, 5, 0, Math.PI * 2);
  ctx.fill();
}

function sea(ctx, top, horizonY) {
  const g = ctx.createLinearGradient(0, horizonY, 0, STAGE.height);
  g.addColorStop(0, PALETTE.seaLight);
  g.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, horizonY, STAGE.width, STAGE.height - horizonY);
  ctx.strokeStyle = 'rgba(255,220,160,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const y = horizonY + 30 + i * 32;
    ctx.beginPath();
    for (let x = 0; x <= STAGE.width; x += 40) {
      const yy = y + Math.sin((x + i * 90) / 90) * 4;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // Moon road on the water.
  ctx.fillStyle = 'rgba(244,234,208,0.18)';
  for (let i = 0; i < 9; i += 1) {
    const w = 60 + i * 14;
    ctx.fillRect(180 - w / 2, horizonY + 12 + i * 26, w, 5);
  }
}

/** The Meridian, steaming for the rocks. `t` 0..1 is how far she has come. */
function ship(ctx, t, horizonY) {
  const x = 120 + t * 880;
  const y = horizonY + 26 + Math.sin(t * 9) * 2;
  ctx.fillStyle = '#101826';
  ctx.fillRect(x, y, 120, 16);
  ctx.fillRect(x + 30, y - 26, 60, 26);
  ctx.fillRect(x + 52, y - 44, 8, 20);
  ctx.fillStyle = '#ffd27a';
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(x + 18 + i * 20, y + 8, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ff5a4a';
  ctx.beginPath();
  ctx.arc(x + 56, y - 48, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

function rocks(ctx, baseY) {
  ctx.fillStyle = PALETTE.rock;
  ctx.beginPath();
  ctx.moveTo(0, STAGE.height);
  ctx.lineTo(0, baseY + 60);
  ctx.lineTo(180, baseY - 10);
  ctx.lineTo(420, baseY + 30);
  ctx.lineTo(700, baseY - 30);
  ctx.lineTo(980, baseY + 20);
  ctx.lineTo(STAGE.width, baseY - 20);
  ctx.lineTo(STAGE.width, STAGE.height);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d5560';
  ctx.beginPath();
  ctx.moveTo(180, baseY - 10);
  ctx.lineTo(260, baseY - 60);
  ctx.lineTo(340, baseY + 10);
  ctx.closePath();
  ctx.fill();
}

function lighthouseTower(ctx, x, baseY, lit) {
  // Tower: white with red bands, gallery and lamp house on top.
  ctx.fillStyle = PALETTE.towerWhite;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.lineTo(x + 26, 190);
  ctx.lineTo(x + 104, 190);
  ctx.lineTo(x + 130, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.towerRed;
  ctx.beginPath();
  ctx.moveTo(x + 10, 430);
  ctx.lineTo(x + 120, 430);
  ctx.lineTo(x + 116, 350);
  ctx.lineTo(x + 14, 350);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 20, 260);
  ctx.lineTo(x + 110, 260);
  ctx.lineTo(x + 108, 210);
  ctx.lineTo(x + 22, 210);
  ctx.closePath();
  ctx.fill();
  // Gallery railing and lamp house.
  ctx.fillStyle = '#2c2620';
  ctx.fillRect(x + 14, 176, 102, 14);
  ctx.fillStyle = lit ? PALETTE.lampGlow : '#3a3f4a';
  ctx.fillRect(x + 40, 138, 50, 40);
  ctx.strokeStyle = '#2c2620';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 40, 138, 50, 40);
  ctx.fillStyle = '#2c2620';
  ctx.beginPath();
  ctx.moveTo(x + 34, 138);
  ctx.lineTo(x + 65, 112);
  ctx.lineTo(x + 96, 138);
  ctx.closePath();
  ctx.fill();
  if (lit) {
    const g = ctx.createRadialGradient(x + 65, 158, 4, x + 65, 158, 260);
    g.addColorStop(0, 'rgba(255,210,122,0.85)');
    g.addColorStop(1, 'rgba(255,210,122,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x + 65, 158, 260, 0, Math.PI * 2);
    ctx.fill();
    // The beam, sweeping out to sea.
    ctx.save();
    ctx.translate(x + 65, 158);
    ctx.rotate(-0.22);
    const beam = ctx.createLinearGradient(0, 0, -700, 0);
    beam.addColorStop(0, 'rgba(255,220,140,0.5)');
    beam.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(-700, -90);
    ctx.lineTo(-700, 90);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function gull(ctx, x, y, fed) {
  ctx.fillStyle = '#f2f0ea';
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 22, y - 16, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath();
  ctx.moveTo(x + 30, y - 18);
  ctx.lineTo(x + 42, y - 14);
  ctx.lineTo(x + 30, y - 11);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#16233f';
  ctx.beginPath();
  ctx.arc(x + 25, y - 18, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f2f0ea';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 8);
  ctx.quadraticCurveTo(x - 34, y - 34, x - 52, y - 18);
  ctx.stroke();
  if (fed) {
    ctx.fillStyle = '#e8b93a';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('♪', x + 34, y - 30);
  }
}

/** Wren, the keeper: yellow coat, red scarf, lantern in hand. Reads by silhouette. */
function wren(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Coat.
  ctx.fillStyle = PALETTE.coat;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.lineTo(-12, -52);
  ctx.quadraticCurveTo(0, -60, 12, -52);
  ctx.lineTo(16, 0);
  ctx.closePath();
  ctx.fill();
  // Scarf.
  ctx.fillStyle = '#a8433a';
  ctx.fillRect(-10, -52, 20, 8);
  ctx.fillRect(6, -46, 6, 18);
  // Head and hood.
  ctx.fillStyle = '#e8b93a';
  ctx.beginPath();
  ctx.arc(0, -66, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f0c9a0';
  ctx.beginPath();
  ctx.arc(0, -64, 9, 0, Math.PI * 2);
  ctx.fill();
  // Legs and boots.
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(-10, 0, 8, 16);
  ctx.fillRect(2, 0, 8, 16);
  // Lantern arm.
  ctx.strokeStyle = '#f0c9a0';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(10, -40);
  ctx.lineTo(26, -30);
  ctx.stroke();
  ctx.fillStyle = '#2c2620';
  ctx.fillRect(20, -30, 12, 16);
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.fillRect(23, -27, 6, 10);
  ctx.restore();
}

function woodenWall(ctx) {
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  ctx.fillStyle = PALETTE.wood;
  for (let x = 0; x < STAGE.width; x += 90) {
    ctx.fillRect(x, 0, 84, STAGE.height);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  for (let x = 0; x < STAGE.width; x += 90) {
    ctx.fillRect(x + 84, 0, 6, STAGE.height);
  }
}

function paintCliff(ctx, state) {
  sky(ctx, PALETTE.duskTop, PALETTE.duskMid, PALETTE.duskLow);
  stars(ctx, 90, 12345);
  moon(ctx, 200, 90);
  sea(ctx, 0, 470);
  ship(ctx, state.ship, 470);
  rocks(ctx, 560);
  lighthouseTower(ctx, 830, 640, state.flags.lampLit);
  // Door at the tower base.
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(868, 470, 74, 170);
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(876, 478, 58, 154);
  ctx.fillStyle = state.flags.doorUnlocked ? '#c9a227' : '#8a7a5a';
  ctx.beginPath();
  ctx.arc(924, 556, 5, 0, Math.PI * 2);
  ctx.fill();
  // Fence with the gull.
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(380, 420);
  ctx.lineTo(620, 420);
  ctx.stroke();
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(392, 380, 10, 90);
  ctx.fillRect(596, 380, 10, 90);
  gull(ctx, 500, 372, state.flags.fedGull);
  // Bucket: a steel pail with a rim, a handle and a fish inside.
  ctx.fillStyle = '#6e7378';
  ctx.beginPath();
  ctx.moveTo(272, 520);
  ctx.lineTo(328, 520);
  ctx.lineTo(320, 572);
  ctx.lineTo(280, 572);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(268, 514, 64, 10);
  ctx.strokeStyle = '#4a4e52';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(300, 518, 26, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#7fa3b8';
  ctx.beginPath();
  ctx.ellipse(300, 518, 22, 6, 0, 0, Math.PI);
  ctx.fill();
  // Oil can: dark steel body, brass cap, spout and handle.
  ctx.fillStyle = '#3f444a';
  ctx.fillRect(664, 502, 46, 42);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(678, 490, 12, 12);
  ctx.fillStyle = '#5c6167';
  ctx.beginPath();
  ctx.moveTo(710, 510);
  ctx.lineTo(730, 492);
  ctx.lineTo(736, 498);
  ctx.lineTo(714, 518);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2c2f33';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(687, 502, 14, Math.PI, 0);
  ctx.stroke();
  // Path.
  ctx.fillStyle = '#6b5a48';
  ctx.beginPath();
  ctx.moveTo(520, 800);
  ctx.lineTo(760, 800);
  ctx.lineTo(900, 640);
  ctx.lineTo(840, 640);
  ctx.closePath();
  ctx.fill();
  wren(ctx, 560, 700, 1.15);
}

function paintStudy(ctx, state) {
  woodenWall(ctx);
  // Warm lamplight.
  const g = ctx.createRadialGradient(640, 330, 40, 640, 330, 700);
  g.addColorStop(0, 'rgba(255,200,120,0.28)');
  g.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  // Bookshelf (left wall).
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(36, 120, 210, 330);
  const bookCols = ['#a8433a', '#3f6b4f', '#c9a227', '#4a6b8a', '#7a4a6b'];
  for (let row = 0; row < 3; row += 1) {
    for (let i = 0; i < 7; i += 1) {
      ctx.fillStyle = bookCols[(row * 3 + i) % bookCols.length];
      ctx.fillRect(48 + i * 27, 140 + row * 100, 20, 72);
    }
  }
  // Mantel with matches (middle-left wall, clear of the shelf).
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(270, 300, 180, 24);
  ctx.fillStyle = '#2c2620';
  ctx.fillRect(290, 235, 140, 65);
  ctx.fillStyle = '#a8433a';
  ctx.fillRect(390, 262, 34, 22);
  // Desk with the logbook.
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(480, 500, 340, 26);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(500, 526, 20, 120);
  ctx.fillRect(780, 526, 20, 120);
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(640, 490);
  ctx.rotate(-0.05);
  ctx.fillRect(-90, -34, 180, 68);
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 2;
  ctx.strokeRect(-90, -34, 180, 68);
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, 34);
  ctx.stroke();
  ctx.strokeStyle = '#5a5a6a';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-80, -22 + i * 11);
    ctx.lineTo(-12, -22 + i * 11);
    ctx.moveTo(12, -22 + i * 11);
    ctx.lineTo(80, -22 + i * 11);
    ctx.stroke();
  }
  ctx.restore();
  // Desk lamp.
  ctx.fillStyle = '#2c2620';
  ctx.fillRect(760, 440, 10, 60);
  ctx.fillStyle = state.flags.readLog ? PALETTE.lampGlow : '#3a3f4a';
  ctx.beginPath();
  ctx.moveTo(740, 440);
  ctx.lineTo(790, 440);
  ctx.lineTo(780, 410);
  ctx.lineTo(750, 410);
  ctx.closePath();
  ctx.fill();
  // Chair with cloth.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(950, 470, 130, 20);
  ctx.fillRect(950, 490, 12, 130);
  ctx.fillRect(1068, 490, 12, 130);
  ctx.fillStyle = '#d8cfc0';
  ctx.beginPath();
  ctx.moveTo(960, 470);
  ctx.quadraticCurveTo(1010, 440, 1070, 470);
  ctx.lineTo(1070, 486);
  ctx.lineTo(960, 486);
  ctx.closePath();
  ctx.fill();
  // Crank handle on its hook.
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(1115, 260, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(1115, 260);
  ctx.lineTo(1115, 300);
  ctx.lineTo(1145, 300);
  ctx.stroke();
  // Spiral stair door.
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(1160, 380, 100, 220);
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(1168, 388, 84, 204);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(1240, 500, 5, 0, Math.PI * 2);
  ctx.fill();
  wren(ctx, 420, 690, 1.1);
}

function paintLampRoom(ctx, state) {
  const f = state.flags;
  // Round room: deep blue walls, round windows.
  ctx.fillStyle = '#232c44';
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  ctx.fillStyle = '#2e3a58';
  for (let x = 0; x < STAGE.width; x += 160) {
    ctx.fillRect(x, 0, 8, STAGE.height);
  }
  // Windows on the sea.
  for (const wx of [150, 950]) {
    ctx.fillStyle = '#0e1626';
    ctx.beginPath();
    ctx.arc(wx + 110, 280, 105, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#16233f';
    ctx.beginPath();
    ctx.arc(wx + 110, 280, 92, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2f5d7d';
    ctx.fillRect(wx + 30, 300, 160, 60);
    ctx.fillStyle = '#f4ead0';
    ctx.beginPath();
    ctx.arc(wx + 60, 230, 16, 0, Math.PI * 2);
    ctx.fill();
    ship(ctx, state.ship, 300);
  }
  // The great Fresnel lens.
  const cx = 640;
  const cy = 300;
  ctx.save();
  ctx.translate(cx, cy);
  for (let ring = 5; ring >= 1; ring -= 1) {
    ctx.fillStyle = f.lensClean ? `rgba(190,220,255,${0.25 + ring * 0.08})` : `rgba(60,58,52,${0.35 + ring * 0.06})`;
    ctx.beginPath();
    ctx.arc(0, 0, ring * 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = f.lensClean ? 'rgba(220,235,255,0.7)' : 'rgba(40,38,34,0.8)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ctx.fillStyle = f.lampLit ? PALETTE.lampGlow : (f.lampOiled ? '#8a6a3a' : '#3a3f4a');
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (f.lampLit) {
    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 420);
    g.addColorStop(0, 'rgba(255,210,122,0.75)');
    g.addColorStop(1, 'rgba(255,210,122,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 420, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.3 + Math.sin(Date.now() / 2400) * 0.12);
    const beam = ctx.createLinearGradient(0, 0, 620, 0);
    beam.addColorStop(0, 'rgba(255,220,140,0.55)');
    beam.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(620, -110);
    ctx.lineTo(620, 110);
    ctx.lineTo(0, 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Lamp base, crank socket, stair down.
  ctx.fillStyle = '#2c2620';
  ctx.fillRect(600, 470, 80, 130);
  ctx.fillStyle = '#4a4038';
  ctx.fillRect(580, 600, 120, 26);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(820, 500, 70, 70);
  ctx.fillStyle = '#2c2620';
  ctx.beginPath();
  ctx.arc(855, 535, 18, 0, Math.PI * 2);
  ctx.fill();
  if (f.crankTurns > 0) {
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(855, 535, 30, -Math.PI / 2, -Math.PI / 2 + (f.crankTurns / 3) * Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(1080, 480, 110, 200);
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(1088, 488, 94, 184);
  wren(ctx, 420, 700, 1.1);
  if (f.lampLit) gull(ctx, 950, 660, true);
}

function paintEnding(ctx, state) {
  // Dawn: the sky warms, the beam still sweeps, the ship is safe.
  const g = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  g.addColorStop(0, '#f4a261');
  g.addColorStop(0.5, '#e8804a');
  g.addColorStop(1, '#7a4a5e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  ctx.fillStyle = '#fff3d0';
  ctx.beginPath();
  ctx.arc(1080, 170, 55, 0, Math.PI * 2);
  ctx.fill();
  sea(ctx, 0, 480);
  ship(ctx, 0.95, 480);
  rocks(ctx, 560);
  lighthouseTower(ctx, 830, 640, true);
  wren(ctx, 560, 700, 1.15);
  gull(ctx, 930, 168, true);
  // The ending words live in the DOM overlay (#ending); the canvas stays a
  // clean dawn scene behind it.
}

/** Paint the current scene (or the ending) onto `ctx`. */
export function paint(ctx, state) {
  ctx.clearRect(0, 0, STAGE.width, STAGE.height);
  if (state.flags.won) {
    paintEnding(ctx, state);
    return;
  }
  if (state.scene === 'cliff') paintCliff(ctx, state);
  else if (state.scene === 'study') paintStudy(ctx, state);
  else paintLampRoom(ctx, state);
}
