const contentful = require("contentful");

const client = contentful.createClient({
    space: process.env["NEXT_PUBLIC_CONTENTFUL_SPACE_ID"],
    accessToken: process.env["NEXT_PUBLIC_CONTENTFUL_API_TOKEN"],
});

export let LoadAllTags = async () => {
    let tags = await client.getTags();
    const initialVal = {};
    let reduced = tags.items.reduce((obj, item) => {
        return { ...obj, [item.sys.id]: item.name };
    }, initialVal);
    return reduced;
};

let calcReadingTime = (wordCount) => {
    const average_wpm = 200;
    let readingTime = Math.ceil(wordCount / average_wpm);
    return readingTime;
};

// Runs at build/ISR time, so props stay small: no post content is sent to the browser.
// Newest first; pass a limit to fetch only the latest few (the homepage uses 3).
export let GetAllPosts = async (limit = 1000) => {
    const [res, tagNames] = await Promise.all([
        client.getEntries({
            content_type: "post",
            select: "sys.id,fields.title,fields.desc,fields.slug,metadata.tags,fields.content",
            order: "-sys.createdAt",
            limit, // default is Contentful's max per request; plenty for this blog
        }),
        LoadAllTags(),
    ]);
    return res.items.map((it) => ({
        id: it.sys.id,
        title: it.fields.title,
        desc: it.fields.desc ?? null,
        slug: it.fields.slug,
        readingTime: calcReadingTime(it.fields.content.split(" ").length),
        tags: it.metadata.tags.map((t) => tagNames[t.sys.id]).filter(Boolean),
    }));
};

export let GetAPost = async (slug) => {
    let res = await client.getEntries({
        content_type: "post",
        select: "fields.title,fields.content,fields.slug,sys.createdAt,sys.updatedAt",
        "fields.slug": slug,
    });
    res.items[0].sys.createdAt = new Date(res.items[0].sys.createdAt);
    res.items[0].sys.updatedAt = new Date(res.items[0].sys.updatedAt);
    return res.items[0];
};

export let GetAllPostSlugs = async () => {
    let res = await client.getEntries({
        content_type: "post",
        select: "fields.slug",
    });
    return res.items;
};
