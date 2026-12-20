/**
 * Subtle multilingual matrix rain backdrop for《語言怪物 — 台法語言挑戰賽》promo page.
 * Respects prefers-reduced-motion and manual toggle.
 */
(function () {
  "use strict";

  const STREAMS = [
    "歡迎來到語言怪物",
    "ㄅㄆㄇㄈㄉㄊㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩ",
    "想妳的彼暗 佇恁兜的亭仔跤",
    "挖洗逮丸郎 譯英我最行",
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "je suis étudiant(e)",
    "je ne sais pas",
    "Défi Taïwan–France",
    "あ捏む湯 免っかわ来じっ套",
    "ごあいちぃとうふぁ",
    "To be or not to be"
  ];

  class MatrixRain {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.enabled = !this.reduced;
      this.columns = [];
      this.rafId = null;
      this.lastTime = 0;
      this.fontSize = 18;
      this.colWidth = 46;

      this._onResize = this.resize.bind(this);
      this._loop = this.loop.bind(this);
      window.addEventListener("resize", this._onResize);
      this.resize();
      if (this.enabled) {
        this.start();
      } else {
        this.canvas.style.opacity = "0";
      }
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.width = w;
      this.height = h;
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
      this.canvas.style.width = w + "px";
      this.canvas.style.height = h + "px";
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      this.colWidth = w < 640 ? 38 : 50;
      const count = Math.ceil(w / this.colWidth);
      this.columns = [];
      for (let i = 0; i < count; i++) {
        const text = STREAMS[Math.floor(Math.random() * STREAMS.length)];
        const chars = Array.from(text);
        this.columns.push({
          x: i * this.colWidth + this.colWidth * 0.5,
          y: Math.random() * (h + 360) - 180,
          speed: 18 + Math.random() * 28,
          chars,
          tailLen: Math.min(chars.length, 9 + Math.floor(Math.random() * 8)),
          scale: 0.86 + Math.random() * 0.24,
          alphaFactor: 0.4 + Math.random() * 0.5
        });
      }
      if (!this.enabled) {
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    }

    setEnabled(enabled) {
      this.enabled = enabled;
      if (enabled) {
        this.canvas.style.opacity = "";
        this.start();
      } else {
        this.canvas.style.opacity = "0";
        this.stop();
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    }

    start() {
      if (this.rafId || !this.enabled) return;
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this._loop);
    }

    stop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    loop(now) {
      if (!this.enabled) {
        this.rafId = null;
        return;
      }
      const dt = Math.min((now - this.lastTime) / 1000, 0.08);
      this.lastTime = now;

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const col of this.columns) {
        const size = Math.round(this.fontSize * col.scale);
        const step = size * 1.32;
        ctx.font = `600 ${size}px "Noto Sans CJK TC", "PingFang TC", "Microsoft JhengHei", monospace`;

        for (let k = 0; k < col.tailLen; k++) {
          const cy = col.y - k * step;
          if (cy < -step || cy > this.height + step) continue;
          const ch = col.chars[k % col.chars.length];
          const fade = Math.pow(1 - k / col.tailLen, 1.4);
          if (k === 0) {
            ctx.fillStyle = `rgba(196, 255, 236, ${0.85 * col.alphaFactor})`;
          } else {
            ctx.fillStyle = `rgba(72, 224, 178, ${0.62 * fade * col.alphaFactor})`;
          }
          ctx.fillText(ch, col.x, cy);
        }

        col.y += col.speed * dt;
        if (col.y - col.tailLen * step > this.height + 60) {
          col.y = -40 - Math.random() * 180;
          const text = STREAMS[Math.floor(Math.random() * STREAMS.length)];
          col.chars = Array.from(text);
          col.tailLen = Math.min(col.chars.length, 9 + Math.floor(Math.random() * 8));
          col.speed = 18 + Math.random() * 28;
        }
      }

      this.rafId = requestAnimationFrame(this._loop);
    }
  }

  window.MatrixRain = MatrixRain;
})();
