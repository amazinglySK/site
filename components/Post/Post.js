import Footer from "../Footer/Footer";

export default function Post({ content, created, updated, title }) {
    return (
        <>
            <p className="mt-4 mb-2 text-xl text-primary">{created}</p>
            <h1 className="mb-6 text-4xl font-bold">{title}</h1>
            <div
                className="prose prose-xl prose-invert max-w-none break-words prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:font-normal prose-img:mx-auto prose-img:block prose-img:max-h-112 prose-img:max-w-4/5"
                dangerouslySetInnerHTML={{ __html: content }}
            ></div>
            <p className="my-6 text-base italic">Last updated on {updated}</p>
            <Footer></Footer>
        </>
    );
}
