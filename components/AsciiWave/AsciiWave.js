import { useEffect, useRef } from "react";
import wave from "../../data/wave.json";

// Glyphs that swap with each other share a vertical position, so the shimmer flickers in place instead of bobbing.
const SETS = [[], [".", ","], [":", ";"], ["-", "~"], ["=", "+"], ["c", "o", "x", "s", "v"], ["a", "e", "z", "n", "u"], ["X", "K", "H", "#"], ["%", "&", "#", "8"], ["@", "8", "B", "M"]];
const WILD = "!@#$%&*<>/\\|{}[]?^~=+";
const FRAME_MS = 70; // ~14 fps keeps the typed, flickery feel
const SHIMMER = 0.025;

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
        for (let i = 0; i < N; i++) {
            L[i] = +wave.lv[(i / cols) | 0][i % cols];
            G[i] = (Math.random() * 5) | 0;
            born[i] = 200 + Math.random() * 1400;
        }

        const reduce = matchMedia("(prefers-reduced-motion: reduce)");
        let cw = 0, ch = 0, ox = 0, oy = 0, dpr = 1, t0 = performance.now(), last = 0, raf = 0;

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

        function draw(now) {
            cx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cx.clearRect(0, 0, cv.width, cv.height);
            cx.font = `${ch < 16 ? 700 : 400} ${(ch / 1.2).toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`;
            cx.textBaseline = "top";
            cx.fillStyle = getComputedStyle(cv).getPropertyValue("--wave").trim();
            const still = reduce.matches;
            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const i = y * cols + x, lvl = L[i];
                    if (!lvl) continue;
                    const chr = !still && now - t0 < born[i]
                        ? WILD[(Math.random() * WILD.length) | 0] // settle-in on load
                        : SETS[lvl][G[i] % SETS[lvl].length];
                    cx.globalAlpha = 0.45 + (0.55 * lvl) / 9;
                    cx.fillText(chr, ox + x * cw, oy + y * ch);
                }
            }
            cx.globalAlpha = 1;
            if (still) return;
            for (let k = 0; k < N * SHIMMER; k++) G[(Math.random() * N) | 0] = (Math.random() * 5) | 0;
        }

        function loop(now) {
            if (now - last > FRAME_MS) {
                draw(now);
                last = now;
            }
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
        const ro = new ResizeObserver(redraw);
        ro.observe(cv);
        // theme switches only change --wave; with reduced motion nothing else would repaint
        const mo = new MutationObserver(() => draw(performance.now()));
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
        reduce.addEventListener("change", start);
        let alive = true;
        // nothing in the DOM uses JetBrains Mono, so fonts.ready would resolve before it is fetched
        const fonts = ["400", "700"].map((w) => document.fonts.load(`${w} 16px "JetBrains Mono"`));
        Promise.all(fonts).catch(() => {}).then(() => alive && start()); // on a font error, draw with the fallback

        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            ro.disconnect();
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
