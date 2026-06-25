"use client";

import React, { useEffect, useRef } from "react";

export function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dropsRef = useRef<number[]>([]);
  const charWidthRef = useRef<number>(8.4); // Default fallback character width

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set initial size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Configure initial columns
    ctx.font = "14px var(--font-mono), JetBrains Mono, monospace";
    ctx.textBaseline = "top";
    let charWidth = ctx.measureText("0").width;
    if (!charWidth || charWidth === 0) charWidth = 8.4;
    charWidthRef.current = charWidth;

    const colWidth = 9 * charWidth;
    const columns = Math.ceil(canvas.width / colWidth);
    
    // Seed drops at random vertical positions to scatter them
    // Each column i has a current row index
    const rowHeight = 18;
    const maxRows = Math.ceil(canvas.height / rowHeight);
    dropsRef.current = Array.from({ length: columns }, () => 
      Math.floor(Math.random() * maxRows)
    );

    let animationFrameId: number;
    let lastTime = performance.now();
    const interval = 60; // Tick approximately every 60ms for smooth elegant pacing

    // Helper to generate a random 8-bit byte string
    const generateByte = () => {
      let byte = "";
      for (let i = 0; i < 8; i++) {
        byte += Math.random() > 0.5 ? "1" : "0";
      }
      return byte;
    };

    const draw = (now: number) => {
      animationFrameId = requestAnimationFrame(draw);

      const elapsed = now - lastTime;
      if (elapsed < interval) return;
      lastTime = now - (elapsed % interval);

      // Faint trailing fade
      ctx.fillStyle = "rgba(12, 13, 13, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = "14px var(--font-mono), JetBrains Mono, monospace";
      ctx.textBaseline = "top";

      // Measure character width again if it's dynamic
      let currentCw = ctx.measureText("0").width;
      if (currentCw && currentCw !== charWidthRef.current) {
        charWidthRef.current = currentCw;
      }
      const activeCw = charWidthRef.current;
      const activeColWidth = 9 * activeCw;

      const drops = dropsRef.current;
      const currentRows = Math.ceil(canvas.height / rowHeight);

      for (let i = 0; i < drops.length; i++) {
        const x = i * activeColWidth;
        const y = drops[i] * rowHeight;

        // Draw standard trailing bits with faint gray/white and low opacity
        if (drops[i] > 0) {
          ctx.fillStyle = `rgba(237, 237, 237, ${0.04 + Math.random() * 0.08})`;
          const trailByte = generateByte();
          ctx.fillText(trailByte, x, (drops[i] - 1) * rowHeight);
        }

        // Draw the leading head-tick of the drop in dim Neon Green tint
        ctx.fillStyle = "rgba(0, 229, 95, 0.25)";
        const headByte = generateByte();
        ctx.fillText(headByte, x, y);

        // Increment drop row, or reset to top randomly when hitting bottom
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        } else {
          drops[i]++;
        }
      }
    };

    animationFrameId = requestAnimationFrame(draw);

    // Resize handler preserving frame buffer
    let debounceTimeout: any;
    const handleResize = () => {
      const currentCanvas = canvasRef.current;
      if (!currentCanvas) return;

      const currentCtx = currentCanvas.getContext("2d");
      if (!currentCtx) return;

      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;

      if (currentCanvas.width === newWidth && currentCanvas.height === newHeight) return;

      // Copy buffer to offscreen canvas
      const offscreen = document.createElement("canvas");
      offscreen.width = currentCanvas.width;
      offscreen.height = currentCanvas.height;
      const offscreenCtx = offscreen.getContext("2d");
      if (offscreenCtx) {
        offscreenCtx.drawImage(currentCanvas, 0, 0);
      }

      // Resize main canvas (which resets context settings)
      currentCanvas.width = newWidth;
      currentCanvas.height = newHeight;

      // Draw buffer back onto resized canvas
      currentCtx.drawImage(offscreen, 0, 0);

      // Recalculate columns and columns array size
      currentCtx.font = "14px var(--font-mono), JetBrains Mono, monospace";
      let newCw = currentCtx.measureText("0").width;
      if (!newCw || newCw === 0) newCw = 8.4;
      charWidthRef.current = newCw;

      const newColWidth = 9 * newCw;
      const newColumns = Math.ceil(newWidth / newColWidth);
      const newMaxRows = Math.ceil(newHeight / rowHeight);

      // Adjust drops array size smoothly without discarding current positions
      const currentDrops = dropsRef.current;
      if (newColumns > currentDrops.length) {
        const addedDrops = Array.from(
          { length: newColumns - currentDrops.length },
          () => Math.floor(Math.random() * newMaxRows)
        );
        dropsRef.current = [...currentDrops, ...addedDrops];
      } else if (newColumns < currentDrops.length) {
        dropsRef.current = currentDrops.slice(0, newColumns);
      }
    };

    const handleResizeDebounced = () => {
      clearTimeout(debounceTimeout);
      debounceTimeout = setTimeout(handleResize, 100);
    };

    window.addEventListener("resize", handleResizeDebounced);

    return () => {
      window.removeEventListener("resize", handleResizeDebounced);
      clearTimeout(debounceTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* High-Performance Canvas for dynamic matrix stream */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: -10,
          backgroundColor: "#0C0D0D",
        }}
      />
      {/* Deep Radial Vignette Mask to shield readability */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: -9,
          background: "radial-gradient(circle at center, transparent 15%, rgba(12, 13, 13, 0.85) 65%, #0C0D0D 100%)",
        }}
      />
    </>
  );
}
