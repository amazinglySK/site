import Post from "@components/Post/Post";
import { GetAllPostSlugs, GetAPost } from "@contentful/postHandlers";
import Head from "next/head";
import ThemeToggle from "@components/ThemeToggle/ThemeToggle";
import Link from "next/link";
import { remark } from "remark";
import html from "remark-html";

export default function PostPage(props) {
    return (
        <>
            <Head>
                <title>{props.title}</title>
            </Head>
            <main className="mx-auto my-4 w-4/5 md:w-2/3">
                <div className="flex items-center justify-between gap-4">
                    <Link href="/blog/">Back to the blog</Link>
                    <ThemeToggle />
                </div>
                <Post
                    content={props.content}
                    updated={props.updated}
                    created={props.created}
                    title={props.title}
                />
            </main>
        </>
    );
}

export async function getStaticPaths() {
    let slugs = await GetAllPostSlugs();
    const paths = slugs.map(({ fields }) => {
        return { params: { id: fields.slug } };
    });
    return {
        paths,
        fallback: "blocking",
    };
}

export async function getStaticProps({ params }) {
    let slug = params.id;
    let data = await GetAPost(slug);
    let { title, content } = data.fields;
    let { createdAt, updatedAt } = data.sys;
    let parsed = await remark().use(html).process(content);
    let str_content = parsed.toString();
    return {
        props: {
            title,
            created: createdAt.toDateString(),
            updated: updatedAt.toDateString(),
            content: str_content,
        },
        revalidate: 300,
    };
}
