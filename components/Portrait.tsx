'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

type Ripple = { x: number; y: number; startedAt: number; intensity: number };

/** Keeps the photograph static and paints pointer ripples on a separate layer behind it. */
export default function Portrait({ motionEnabled = true }: { motionEnabled?: boolean }) {
  const figureRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const figure = figureRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!figure || !canvas || !context || !motionEnabled) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const duration = coarsePointer ? 850 : 1150;
    const opacityScale = coarsePointer ? 0.16 : 0.28;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let frame = 0;
    let lastRippleAt = 0;
    let lastX = -1000;
    let lastY = -1000;
    const ripples: Ripple[] = [];

    const resize = () => {
      const bounds = figure.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      dpr = Math.min(window.devicePixelRatio || 1, coarsePointer ? 1 : 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paint = (now: number) => {
      frame = 0;
      context.clearRect(0, 0, width, height);
      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index];
        const age = now - ripple.startedAt;
        if (age >= duration) {
          ripples.splice(index, 1);
          continue;
        }

        const progress = age / duration;
        const ease = 1 - Math.pow(1 - progress, 3);
        const radius = (coarsePointer ? 42 : 28) + ease * (coarsePointer ? 90 : 172);
        const alpha = opacityScale * ripple.intensity * Math.pow(1 - progress, 2);

        // Two thin wave fronts stay behind the portrait and never sample or alter its pixels.
        context.beginPath();
        context.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(220, 207, 184, ${alpha})`;
        context.lineWidth = coarsePointer ? 1 : 1.15;
        context.stroke();

        context.beginPath();
        context.arc(ripple.x, ripple.y, Math.max(0, radius - (coarsePointer ? 13 : 19)), 0, Math.PI * 2);
        context.strokeStyle = `rgba(220, 207, 184, ${alpha * 0.38})`;
        context.lineWidth = 0.8;
        context.stroke();
      }

      if (ripples.length) frame = window.requestAnimationFrame(paint);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const addRipple = (event: PointerEvent, intensity: number) => {
      const bounds = figure.getBoundingClientRect();
      const x = Math.max(0, Math.min(width, event.clientX - bounds.left));
      const y = Math.max(0, Math.min(height, event.clientY - bounds.top));
      const now = performance.now();
      const moved = Math.hypot(x - lastX, y - lastY);
      if (now - lastRippleAt < (coarsePointer ? 250 : 135) || moved < (coarsePointer ? 26 : 14)) return;
      ripples.push({ x, y, startedAt: now, intensity });
      if (ripples.length > 5) ripples.shift();
      lastRippleAt = now;
      lastX = x;
      lastY = y;
      schedule();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') addRipple(event, 1);
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
        lastX = -1000;
        lastY = -1000;
        addRipple(event, 0.75);
      }
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') addRipple(event, 0.45);
      lastX = -1000;
      lastY = -1000;
    };
    const onTouch = (event: PointerEvent) => {
      if (event.pointerType === 'touch') addRipple(event, 0.7);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(figure);
    resize();
    figure.addEventListener('pointerenter', onEnter, { passive: true });
    figure.addEventListener('pointermove', onMove, { passive: true });
    figure.addEventListener('pointerleave', onLeave, { passive: true });
    figure.addEventListener('pointerdown', onTouch, { passive: true });

    return () => {
      observer.disconnect();
      figure.removeEventListener('pointerenter', onEnter);
      figure.removeEventListener('pointermove', onMove);
      figure.removeEventListener('pointerleave', onLeave);
      figure.removeEventListener('pointerdown', onTouch);
      window.cancelAnimationFrame(frame);
      ripples.length = 0;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [motionEnabled]);

  return <figure className="portrait-scene" ref={figureRef} aria-label="Portrait of Samiksha Kenvadekar">
    <div className="portrait-halo" aria-hidden="true" />
    <canvas className="portrait-ripple" ref={canvasRef} aria-hidden="true" />
    <Image className="portrait-image" src="/images/portrait-cutout.png" alt="Samiksha Kenvadekar" fill priority sizes="(max-width: 700px) 88vw, 48vw" />
    <div className="portrait-edge-light" aria-hidden="true" />
  </figure>;
}
