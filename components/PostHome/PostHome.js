import PostCard from "@components/PostCard/PostCard";
import { AppConfig } from "@utils/config";
import { useState } from "react";
import styles from "./PostHome.module.css";

export default function PostHome({ posts }) {
    const [shown, setShown] = useState(AppConfig.postsPerLoad);

    return (
        <>
            {posts.slice(0, shown).map((post) => (
                <PostCard
                    title={post.title}
                    desc={post.desc}
                    readingTime={post.readingTime}
                    link={post.slug}
                    tags={post.tags}
                    key={post.id}
                />
            ))}
            {shown < posts.length && (
                <button
                    className={styles.loadMore}
                    onClick={() => setShown(shown + AppConfig.postsPerLoad)}
                >
                    Load More Posts
                </button>
            )}
        </>
    );
}
