import HomePage from "@components/Home/Home";
import Footer from "@components/Footer/Footer";
import Blob from "@components/Blob/Blob";
import Head from "next/head";
import { GetAllPosts } from "@contentful/postHandlers";

export default function Home({ posts }) {
    return (
        <>
            <Head>
                <title>amazinglySK</title>
            </Head>
            <Blob />
            <main className="relative z-100 mx-auto max-w-310 p-3 md:p-6">
                <HomePage posts={posts} />
                <Footer></Footer>
            </main>
        </>
    );
}

export async function getStaticProps() {
    const posts = (await GetAllPosts()).slice(0, 3).map((p) => ({
        title: p.title,
        slug: p.slug,
        readingTime: p.readingTime,
        tag: p.tags[0] ?? null,
    }));
    return {
        props: { posts },
        revalidate: 300,
    };
}
