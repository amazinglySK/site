import PostCard from "@components/PostCard/PostCard";
import { AppConfig } from "@utils/config";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function PostHome({ posts }) {
    const [shown, setShown] = useState(AppConfig.postsPerLoad);

    return (
        <div className="flex flex-col gap-6">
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
                // shortcut: font-sans and text colour because preflight is off (buttons inherit neither); drop in Task 9
                <Button
                    variant="outline"
                    className="self-start font-sans text-base text-primary"
                    onClick={() => setShown(shown + AppConfig.postsPerLoad)}
                >
                    Load More Posts
                </Button>
            )}
        </div>
    );
}
