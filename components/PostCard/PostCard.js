import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function PostCard({ readingTime, title, desc, link, tags }) {
    return (
        <Link href={`/blog/${link}`} shallow={true} className="group block">
            <Card className="gap-4 transition-colors group-hover:border-primary">
                <CardHeader>
                    <p className="m-0 text-xl text-primary">{readingTime} min</p>
                    {/* CardTitle renders a <div>; keep the <h2> for heading order */}
                    <h2 className="text-4xl leading-tight font-semibold group-hover:underline">
                        {title}
                    </h2>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <p className="m-0 text-xl">{desc}</p>
                    <div className="flex flex-wrap gap-2">
                        {tags.map((t, i) => (
                            <Badge key={i} variant="outline" className="text-primary">
                                {t}
                            </Badge>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
