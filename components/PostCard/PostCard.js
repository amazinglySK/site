import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function PostCard({ readingTime, title, desc, link, tags }) {
    return (
        <Link href={`/blog/${link}`} shallow={true} className="group block">
            <Card className="gap-4 transition-colors group-hover:border-primary">
                <CardHeader>
                    <p className="m-0 text-xl text-primary">{readingTime} min</p>
                    <CardTitle className="text-4xl leading-tight group-hover:underline">
                        {title}
                    </CardTitle>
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
