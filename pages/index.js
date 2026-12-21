import HomePage from "@components/Home/Home";
import Footer from "@components/Footer/Footer";
import Blob from "@components/Blob/Blob";
import Head from "next/head";

export default function Home() {
    return (
        <>
            <Head>
                <title>amazinglySK</title>
            </Head>
            <Blob />
            <main className="relative z-100 flex min-h-screen flex-col items-center justify-center">
                <div className="w-4/5">
                    <HomePage />
                </div>
                <Footer></Footer>
            </main>
        </>
    );
}
