import HomePage from "@components/Home/Home";
import Footer from "@components/Footer/Footer";
import Head from "next/head";

export default function Home() {
    return (
        <>
            <Head>
                <title>amazinglySK</title>
            </Head>
            <main className="mx-auto max-w-[81rem] p-3 md:p-6">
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
