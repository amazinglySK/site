import Head from "next/head";
import ThemeToggle from "@components/ThemeToggle/ThemeToggle";
import PostHome from "@components/PostHome/PostHome";
import Footer from "@components/Footer/Footer";
import Link from "next/link";
import { GetAllPosts } from "@contentful/postHandlers";

export default function Blog({ posts }) {
    return (
        <>
            <Head>
                <title>stylus | amazinglySK</title>
            </Head>
            <main className="relative z-100 flex min-h-screen flex-col items-center justify-center">
                <div className="mt-4 w-4/5 md:w-2/3">
                    <div className="flex items-center justify-between gap-4">
                        <Link href="/">Back to the portfolio</Link>
                        <ThemeToggle />
                    </div>
                    <h1 className="my-4 text-5xl font-bold text-primary">
                        stylus (/ˈstʌɪləs/) : 🖋️
                    </h1>
                    <PostHome posts={posts} />
                </div>
                <Footer></Footer>
            </main>
        </>
    );
}

export async function getStaticProps() {
    return {
        props: { posts: await GetAllPosts() },
        revalidate: 300,
    };
}
