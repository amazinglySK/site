import styles from "./Blob.module.css";
import { useEffect } from "react";

export default function Blob() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let el = document.getElementById("blob");
        const onMove = (event) => {
            const { clientX, clientY } = event;
            el.animate(
                {
                    left: `${clientX}px`,
                    top: `${clientY}px`,
                },
                { duration: 1500, fill: "forwards" }
            );
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
    }, []);
    return (
        <>
            <div id="blob" className={styles.blob}></div>
            <div className={styles.blur}></div>
        </>
    );
}
