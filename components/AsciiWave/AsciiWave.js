import { useEffect, useRef } from "react";
import wave from "../../data/wave.json";

// Glyphs that swap with each other share a vertical position, so the shimmer flickers in place instead of bobbing.
// Levels run 1-9, so 0 is unused.
const SETS = [[], [".", ","], [":", ";"], ["-", "~"], ["=", "+"], ["c", "o", "x", "s", "v"], ["a", "e", "z", "n", "u"], ["X", "K", "H", "#"], ["%", "&", "#", "8"], ["@", "8", "B", "M"]];
const WILD = "!@#$%&*<>/\\|{}[]?^~=+";
const FRAME_MS = 70; // ~14 fps keeps the typed, flickery feel
const SHIMMER = 0.025;
const GLOW_RADIUS = 0.32; // share of the canvas width
const PAPER = [255, 242, 219]; // the light theme's --background
const INK = 2.8; // about 1 / the share of a cell that a dense letter covers
const GLOW_LAG = 220; // ms per easing step; higher is more sluggish

// Cream shows through around the letters and washes the print's colours out, so on the light page each letter gets
// a stronger ink: one that averages back to the print's colour once the cream around it is mixed in.
function inkOnPaper(rgb) {
    let k = INK;
    // stop before a channel drops under half its value, or navy and grey turn black
    rgb.forEach((v, c) => { if (v < PAPER[c]) k = Math.min(k, (PAPER[c] - v / 2) / (PAPER[c] - v)); });
    return rgb.map((v, c) => Math.min(255, Math.round(PAPER[c] - k * (PAPER[c] - v))));
}

export default function AsciiWave({ className }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const cv = canvasRef.current;
        const cx = cv.getContext("2d");
        const { cols, rows } = wave;
        const N = cols * rows;
        const L = new Uint8Array(N);
        const G = new Uint8Array(N);
        const born = new Float32Array(N);
        const RGB = []; // the print's average colour under each character, from scripts/wave.mjs
        const INKED = []; // the same, for the light page
        for (let i = 0; i < N; i++) {
            L[i] = +wave.lv[(i / cols) | 0][i % cols];
            G[i] = (Math.random() * 5) | 0;
            born[i] = 200 + Math.random() * 1400;
            const hex = wave.rgb[(i / cols) | 0].slice((i % cols) * 6, (i % cols) * 6 + 6);
            RGB[i] = "#" + hex;
            INKED[i] = `rgb(${inkOnPaper(hex.match(/../g).map((c) => parseInt(c, 16)))})`;
        }

        const reduce = matchMedia("(prefers-reduced-motion: reduce)");
        let cw = 0, ch = 0, ox = 0, oy = 0, dpr = 1, t0 = performance.now(), last = 0, prev = 0, raf = 0;
        // the blob (x, y) chases a midpoint (mx, my) that chases the pointer (tx, ty), so it is slow to set off as well as to arrive
        const glow = { x: 0, y: 0, mx: 0, my: 0, tx: 0, ty: 0, on: false, power: 0 };

        function size() {
            dpr = devicePixelRatio || 1;
            const w = cv.clientWidth, h = cv.clientHeight;
            cv.width = w * dpr;
            cv.height = h * dpr;
            cw = Math.min(w / cols, h / (rows * 2));
            ch = cw * 2;
            ox = (w - cw * cols) / 2;
            oy = (h - ch * rows) / 2;
        }

        function moveGlow(now) {
            const dt = now - prev;
            prev = now;
            const follow = 1 - Math.exp(-dt / GLOW_LAG);
            glow.mx += (glow.tx - glow.mx) * follow;
            glow.my += (glow.ty - glow.my) * follow;
            glow.x += (glow.mx - glow.x) * follow;
            glow.y += (glow.my - glow.y) * follow;
            glow.power += (glow.on - glow.power) * (1 - Math.exp(-dt / 180));
            if (!glow.on && glow.power < 0.01) glow.power = 0;
        }

        // 1 around the pointer, 0 at the blob's slowly wobbling edge
        function glowAt(px, py, now) {
            const dx = px - glow.x, dy = py - glow.y, a = Math.atan2(dy, dx);
            const edge = 1 + 0.1 * Math.sin(3 * a + now / 700) + 0.07 * Math.sin(2 * a - now / 1100);
            const d = Math.hypot(dx, dy) / (cv.clientWidth * GLOW_RADIUS * edge);
            return d < 1 ? glow.power * Math.min(1, 2.5 * (1 - d * d) ** 2) : 0; // full colour for most of the blob, then a soft edge
        }

        function draw(now) {
            cx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cx.clearRect(0, 0, cv.clientWidth, cv.clientHeight); // CSS px, because of the transform above
            cx.font = `700 ${(ch / 1.2).toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`;
            cx.textBaseline = "top";
            const css = getComputedStyle(cv);
            const ink = css.getPropertyValue("--wave").trim();
            // dense letters are the darkest parts on a light page, but the brightest on a dark one
            const dark = document.documentElement.classList.contains("dark");
            cx.fillStyle = ink;
            const still = reduce.matches, lit = !still && glow.power > 0;
            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const i = y * cols + x;
                    const px = ox + x * cw, py = oy + y * ch;
                    const g = lit ? glowAt(px + cw / 2, py + cw, now) : 0;
                    const rest = dark ? Math.round(1 + (9 - L[i]) ** 2 / 8) : L[i]; // squared, so the sky stays dimmer than the foam
                    const lvl = Math.round(rest + (9 - rest) * g); // letters thicken in the glow, so pale and dark colours still show
                    const chr = !still && now - t0 < born[i]
                        ? WILD[(Math.random() * WILD.length) | 0] // settle-in on load
                        : SETS[lvl][G[i] % SETS[lvl].length];
                    if (g < 0.99) {
                        cx.globalAlpha = (0.3 + (0.7 * rest) / 9) * (1 - g); // fades out so it doesn't muddy the print's colour
                        cx.fillText(chr, px, py);
                    }
                    if (g > 0.01) {
                        cx.globalAlpha = g;
                        cx.fillStyle = dark ? RGB[i] : INKED[i];
                        cx.fillText(chr, px, py);
                        cx.fillStyle = ink;
                    }
                }
            }
            cx.globalAlpha = 1;
        }

        function loop(now) {
            moveGlow(now);
            const tick = now - last > FRAME_MS;
            if (tick) {
                for (let k = 0; k < N * SHIMMER; k++) G[(Math.random() * N) | 0] = (Math.random() * 5) | 0;
                last = now;
            }
            // the glow needs every frame to move smoothly; the shimmer alone stays at FRAME_MS
            if (tick || glow.power > 0) draw(now);
            raf = reduce.matches ? 0 : requestAnimationFrame(loop);
        }

        function start() {
            cancelAnimationFrame(raf);
            size();
            if (reduce.matches) draw(performance.now());
            else raf = requestAnimationFrame(loop);
        }

        const redraw = () => {
            size();
            draw(performance.now());
        };
        const onMove = (e) => {
            glow.tx = e.offsetX;
            glow.ty = e.offsetY;
            if (!glow.power) {
                // appear under the pointer, don't fly in
                glow.x = glow.mx = glow.tx;
                glow.y = glow.my = glow.ty;
            }
            glow.on = true;
        };
        const onLeave = () => (glow.on = false);
        cv.addEventListener("pointermove", onMove);
        cv.addEventListener("pointerleave", onLeave);
        const ro = new ResizeObserver(redraw);
        ro.observe(cv);
        addEventListener("resize", redraw); // browser zoom can change the pixel ratio without changing the canvas size
        // theme switches only change --wave; with reduced motion nothing else would repaint
        const mo = new MutationObserver(() => draw(performance.now()));
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
        reduce.addEventListener("change", start);
        let alive = true;
        // nothing in the DOM uses JetBrains Mono, so fonts.ready would resolve before it is fetched
        document.fonts.load('700 16px "JetBrains Mono"').catch(() => {}).then(() => alive && start()); // on a font error, draw with the fallback

        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            cv.removeEventListener("pointermove", onMove);
            cv.removeEventListener("pointerleave", onLeave);
            ro.disconnect();
            removeEventListener("resize", redraw);
            mo.disconnect();
            reduce.removeEventListener("change", start);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            role="img"
            aria-label="Hokusai's Great Wave off Kanagawa, its claw-like crest drawn in text characters"
            className={className}
            // canvas takes the art's own shape (each cell is twice as tall as wide), so nothing is left empty around it
            style={{ aspectRatio: `${wave.cols} / ${wave.rows * 2}` }}
        />
    );
}
