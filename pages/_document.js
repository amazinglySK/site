import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
    return (
        // next-themes sets the theme class on <html> before React hydrates
        // everything is sized in rem, so stepping up the root size on big screens grows text, spacing and art together
        <Html
            lang="en"
            className="3xl:text-[125%] 4xl:text-[150%] 5xl:text-[187.5%] 6xl:text-[225%] 7xl:text-[300%]"
            suppressHydrationWarning
        >
            <Head />
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
