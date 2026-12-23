'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const CELL = 7;
const RADIUS = 138;
const ASCII = ' .:-=+*#%@';

export default function FragmentedPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const img = new window.Image();
    const sample = document.createElement('canvas');
    const sampleCtx = sample.getContext('2d', { willReadFrequently: true });
    if (!sampleCtx) return;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let imageData: ImageData | null = null;
    let pointer = { x: -1000, y: -1000, active: false };

    const paint = () => {
      if (!img.complete || !img.naturalWidth || !imageData) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (!pointer.active) return;

      const shade = ctx.createRadialGradient(pointer.x, pointer.y, 4, pointer.x, pointer.y, RADIUS);
      shade.addColorStop(0, 'rgba(0,0,0,.66)');
      shade.addColorStop(.62, 'rgba(0,0,0,.48)');
      shade.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, width, height);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 ${CELL}px "Courier New", monospace`;
      for (let y = Math.floor((pointer.y - RADIUS) / CELL) * CELL; y <= pointer.y + RADIUS; y += CELL) {
        for (let x = Math.floor((pointer.x - RADIUS) / CELL) * CELL; x <= pointer.x + RADIUS; x += CELL) {
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          if (distance >= RADIUS) continue;
          const sx = Math.max(0, Math.min(sample.width - 1, Math.round(x / width * sample.width)));
          const sy = Math.max(0, Math.min(sample.height - 1, Math.round(y / height * sample.height)));
          const index = (sy * sample.width + sx) * 4;
          const luminance = imageData.data[index] * .2126 + imageData.data[index + 1] * .7152 + imageData.data[index + 2] * .0722;
          const character = ASCII[Math.round((1 - luminance / 255) * (ASCII.length - 1))];
          if (character === ' ') continue;
          const falloff = Math.pow(1 - distance / RADIUS, 1.25);
          ctx.globalAlpha = .2 + falloff * .8;
          ctx.fillStyle = '#fff';
          ctx.fillText(character, x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      sample.width = Math.max(1, Math.round(width));
      sample.height = Math.max(1, Math.round(height));
      if (img.complete && img.naturalWidth) {
        const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
        const sourceWidth = width / scale;
        const sourceHeight = height / scale;
        const sourceX = (img.naturalWidth - sourceWidth) / 2;
        const sourceY = (img.naturalHeight - sourceHeight) * .3;
        sampleCtx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, sample.width, sample.height);
        imageData = sampleCtx.getImageData(0, 0, sample.width, sample.height);
      }
      paint();
    };

    const point = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true };
      paint();
    };
    const clear = () => {
      pointer.active = false;
      paint();
    };

    img.onload = () => {
      setReady(true);
      resize();
    };
    img.src = '/images/portrait.jpg';
    canvas.addEventListener('pointermove', point);
    canvas.addEventListener('pointerdown', point);
    canvas.addEventListener('pointerleave', clear);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    return () => {
      observer.disconnect();
      canvas.removeEventListener('pointermove', point);
      canvas.removeEventListener('pointerdown', point);
      canvas.removeEventListener('pointerleave', clear);
    };
  }, []);

  return <figure className="fragment-portrait" aria-label="Portrait of Samiksha Kenvadekar with an interactive ASCII reveal">
    <Image className="portrait-fallback" src="/images/portrait.jpg" alt="Portrait of Samiksha Kenvadekar" fill priority sizes="(max-width: 700px) 84vw, 58vw" />
    <canvas ref={canvasRef} aria-hidden="true" className={ready ? 'portrait-canvas ready' : 'portrait-canvas'} />
  </figure>;
}
