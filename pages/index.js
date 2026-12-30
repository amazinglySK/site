import HomePage from "@components/Home/Home";
import Footer from "@components/Footer/Footer";
import Head from "next/head";

export default function Home() {
    return (
        <>
            <Head>
                <title>amazinglySK</title>
            </Head>
            <main className="mx-auto w-4/5 max-w-[81rem] pt-8 pb-3 md:pt-16 md:pb-6 text-xl xl:text-2xl">
                <HomePage />
                <Footer></Footer>
            </main>
        </>
    );
}

// rebuilt daily so the footer's year doesn't freeze at the last deploy
export async function getStaticProps() {
    return { props: {}, revalidate: 86400 };
}
