import * as THREE from 'three';

function createCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

export function createGlowTexture(inner = 'rgba(255,235,175,1)', mid = 'rgba(255,170,60,0.45)') {
  const { canvas, ctx } = createCanvas(128, 128);
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.28, mid);
  grad.addColorStop(0.65, 'rgba(255,120,25,0.10)');
  grad.addColorStop(1, 'rgba(255,100,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createStoneFloorTexture() {
  const { canvas, ctx } = createCanvas(512, 512);
  ctx.fillStyle = '#2d1c1d';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle flagstone tiles
  const tile = 128;
  for (let y = 0; y < 512; y += tile) {
    for (let x = 0; x < 512; x += tile) {
      const shade = 38 + Math.floor(Math.random() * 14);
      const r = shade + 14;
      const g = shade - 4;
      const b = shade - 2;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + 3, y + 3, tile - 6, tile - 6);

      // Subtle sandstone grain
      for (let i = 0; i < 60; i++) {
        const px = x + 4 + Math.random() * (tile - 8);
        const py = y + 4 + Math.random() * (tile - 8);
        ctx.fillStyle = `rgba(255,215,150,${(Math.random() * 0.05).toFixed(3)})`;
        ctx.fillRect(px, py, 2 + Math.random() * 4, 2);
      }

      // Faint gold inlay bevel
      ctx.strokeStyle = 'rgba(218,175,92,0.16)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 6, y + 6, tile - 12, tile - 12);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 12);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createOrnateDoorTexture(isRight = false) {
  const { canvas, ctx } = createCanvas(512, 1024);

  // Deep royal maroon wood base
  const bg = ctx.createLinearGradient(0, 0, 512, 1024);
  bg.addColorStop(0, '#5a1019');
  bg.addColorStop(0.5, '#3f0a12');
  bg.addColorStop(1, '#2a060b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 1024);

  // Subtle vertical wood grain
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = `rgba(18,2,4,${(Math.random() * 0.2).toFixed(3)})`;
    ctx.fillRect(Math.random() * 512, 0, 1 + Math.random() * 3, 1024);
  }

  // Ornate gold outer frame
  ctx.strokeStyle = '#d9ae52';
  ctx.lineWidth = 24;
  ctx.strokeRect(20, 20, 472, 984);

  ctx.strokeStyle = '#f5dc8f';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, 428, 940);

  // Carved gold recessed panels
  const panels = [
    { x: 76, y: 80, w: 360, h: 220 },
    { x: 76, y: 340, w: 360, h: 320 },
    { x: 76, y: 700, w: 360, h: 240 }
  ];

  panels.forEach((p, idx) => {
    ctx.fillStyle = 'rgba(20,3,6,0.45)';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = '#d4a64a';
    ctx.lineWidth = 8;
    ctx.strokeRect(p.x, p.y, p.w, p.h);

    ctx.strokeStyle = 'rgba(248,224,142,0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x + 14, p.y + 14, p.w - 28, p.h - 28);

    const cx = p.x + p.w / 2;
    const cy = p.y + p.h / 2;

    if (idx === 1) {
      // Center lotus medallion
      ctx.save();
      ctx.translate(cx, cy);
      for (let k = 0; k < 12; k++) {
        ctx.save();
        ctx.rotate((k * Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.quadraticCurveTo(22, -62, 0, -108);
        ctx.quadraticCurveTo(-22, -62, 0, -18);
        ctx.fillStyle = k % 2 === 0 ? 'rgba(225,180,82,0.82)' : 'rgba(182,130,45,0.68)';
        ctx.fill();
        ctx.strokeStyle = '#f8e3a0';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fillStyle = '#e6be62';
      ctx.fill();
      ctx.strokeStyle = '#7a1924';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fillStyle = '#fff0b8';
      ctx.fill();
      ctx.restore();
    } else {
      // Diamond lattice carving
      ctx.strokeStyle = 'rgba(222,175,80,0.6)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, p.y + 28);
      ctx.lineTo(p.x + p.w - 30, cy);
      ctx.lineTo(cx, p.y + p.h - 28);
      ctx.lineTo(p.x + 30, cy);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(225,182,84,0.8)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#fff1be';
      ctx.fill();
    }
  });

  // Brass door studs across frame
  const studColor = ctx.createRadialGradient(0, 0, 0, 0, 0, 9);
  studColor.addColorStop(0, '#fff3bf');
  studColor.addColorStop(1, '#a97923');
  for (let y = 80; y <= 960; y += 90) {
    [56, 456].forEach((x) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = studColor;
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // Ornate brass ring handle near inner meeting edge
  const handleX = isRight ? 92 : 420;
  const handleY = 540;
  ctx.beginPath();
  ctx.arc(handleX, handleY, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#f2ce74';
  ctx.fill();
  ctx.strokeStyle = '#6f4b10';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(handleX, handleY + 28, 30, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd978';
  ctx.lineWidth = 10;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createKolamTexture() {
  const { canvas, ctx } = createCanvas(1024, 1024);
  const cx = 512;
  const cy = 512;

  ctx.fillStyle = '#2d1016';
  ctx.beginPath();
  ctx.arc(cx, cy, 500, 0, Math.PI * 2);
  ctx.fill();

  // Outer marigold & gold rings
  const rings = [
    { r: 486, color: '#d6a442', width: 10 },
    { r: 462, color: '#f5dca0', width: 4 },
    { r: 432, color: '#e67e22', width: 18 },
    { r: 400, color: '#9c1c2c', width: 22 },
    { r: 368, color: '#d9aa48', width: 6 }
  ];
  rings.forEach(({ r, color, width }) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // 24 lotus petals outer halo
  for (let i = 0; i < 24; i++) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((i * Math.PI * 2) / 24);
    ctx.beginPath();
    ctx.moveTo(0, -240);
    ctx.quadraticCurveTo(34, -305, 0, -356);
    ctx.quadraticCurveTo(-34, -305, 0, -240);
    ctx.fillStyle = i % 2 === 0 ? '#f0c45e' : '#f7e5b7';
    ctx.fill();
    ctx.strokeStyle = '#6f141e';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  // Geometric star kolam
  ctx.save();
  ctx.translate(cx, cy);
  for (let layer = 0; layer < 2; layer++) {
    ctx.save();
    ctx.rotate(layer * (Math.PI / 8));
    ctx.beginPath();
    for (let i = 0; i <= 16; i++) {
      const a = (i * Math.PI * 2) / 16;
      const r = i % 2 === 0 ? 236 : 138;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = layer === 0 ? 'rgba(218,165,64,0.28)' : 'rgba(180,35,52,0.5)';
    ctx.fill();
    ctx.strokeStyle = '#f8e4a8';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.restore();
  }

  // Inner sacred lotus core
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.moveTo(0, -36);
    ctx.quadraticCurveTo(28, -96, 0, -138);
    ctx.quadraticCurveTo(-28, -96, 0, -36);
    ctx.fillStyle = i % 2 === 0 ? '#e35d2f' : '#ffcf56';
    ctx.fill();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.fillStyle = '#f6d473';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fillStyle = '#fff5d1';
  ctx.fill();

  // Dots around rim
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI * 2) / 48;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 448, Math.sin(a) * 448, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff4d2';
    ctx.fill();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCrestTexture(monogram, tamilLine) {
  const { canvas, ctx } = createCanvas(1024, 512);
  ctx.clearRect(0, 0, 1024, 512);

  // Outer golden wreath glow
  const glow = ctx.createRadialGradient(512, 240, 40, 512, 240, 320);
  glow.addColorStop(0, 'rgba(255,210,115,0.45)');
  glow.addColorStop(0.5, 'rgba(218,155,55,0.14)');
  glow.addColorStop(1, 'rgba(218,155,55,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 512);

  // Decorative arch ring
  ctx.save();
  ctx.translate(512, 232);
  ctx.strokeStyle = 'rgba(248,214,126,0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 178, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(248,214,126,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 194, 0, Math.PI * 2);
  ctx.stroke();

  // Small cardinal diamonds
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    ctx.save();
    ctx.translate(Math.cos(a) * 186, Math.sin(a) * 186);
    ctx.rotate(a + Math.PI / 4);
    ctx.fillStyle = '#ffe59c';
    ctx.fillRect(-6, -6, 12, 12);
    ctx.restore();
  }
  ctx.restore();

  // Monogram text
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(255,190,70,0.85)';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#fff0c2';
  ctx.font = 'bold 112px Georgia, "Times New Roman", serif';
  ctx.fillText(monogram, 512, 224);

  // Subtitle
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#f7d588';
  ctx.font = '600 32px Georgia, "Noto Sans Tamil", serif';
  ctx.fillText(tamilLine, 512, 316);

  // Small bottom ornament line
  ctx.strokeStyle = 'rgba(255,216,130,0.75)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(350, 368);
  ctx.lineTo(674, 368);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPetalTexture() {
  const { canvas, ctx } = createCanvas(64, 64);
  ctx.clearRect(0, 0, 64, 64);
  ctx.beginPath();
  ctx.moveTo(32, 6);
  ctx.bezierCurveTo(56, 18, 56, 48, 32, 58);
  ctx.bezierCurveTo(8, 48, 8, 18, 32, 6);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPillarsBumpTexture() {
  const { canvas, ctx } = createCanvas(256, 512);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 512);

  // Horizontal carved bands
  for (let y = 0; y < 512; y += 64) {
    ctx.fillStyle = '#c0c0c0';
    ctx.fillRect(0, y, 256, 10);
    ctx.fillStyle = '#404040';
    ctx.fillRect(0, y + 10, 256, 6);
  }
  // Vertical flutes
  for (let x = 0; x < 256; x += 32) {
    ctx.fillStyle = 'rgba(220,220,220,0.35)';
    ctx.fillRect(x + 8, 20, 12, 472);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
