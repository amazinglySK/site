import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@components/ThemeToggle/ThemeToggle";

export default function HomePage() {
    return (
        <div className="mt-4 flex flex-col-reverse gap-4 md:flex-row">
            <div className="w-full md:w-3/5">
                <div className="flex items-center justify-between gap-4">
                    <h1 className="my-5 text-3xl font-bold">
                        Hey I am <span className="text-primary">Shashwat</span> !
                    </h1>
                    <ThemeToggle />
                </div>
                <ul className="my-4 list-disc pl-10 text-xl leading-normal">
                    <li>📍 East Lansing, MI</li>
                    <li>
                        🧑‍🎓 CS & Math major at{" "}
                        <Link href="https://msu.edu" target="_blank">
                            MSU
                        </Link>{" "}
                        (Go Green!)
                    </li>
                    <li>🤝 Freelance developer</li>
                </ul>
                <blockquote className="my-6 border-l-4 border-primary pl-6 text-xl leading-relaxed italic text-muted-foreground [&_strong]:font-semibold [&_strong]:text-primary">
                    "First part of your life you <strong>learn</strong>; second part of your life you <strong>earn</strong>; third part of your life you <strong>return</strong>."
                    <br />
                    — Denzel Washington
                </blockquote>
                <p className="my-6 text-2xl">
                    Checkout my blog: <Link href="/blog">stylus</Link>
                    {" "}
                    (I write; sometimes...)
                </p>
                <p className="my-6 text-2xl">Feel free to contact me for any project ideas/discussion</p>
                <p className="my-6 text-2xl">
                    Email me at:{" "}
                    <a href="mailto:krish183@msu.edu">
                        krish183@msu.edu
                    </a>
                </p>
            </div>
            <div className="flex w-full flex-col items-center justify-center md:w-2/5">
                <Avatar className="size-50 md:size-62">
                    <AvatarImage src="/pfp.jpg" alt="Shashwat Krishna" className="object-cover" />
                    <AvatarFallback className="text-4xl">SK</AvatarFallback>
                </Avatar>
                <div className="mt-8 flex w-full items-center justify-center gap-8">
                    <Button asChild variant="link" className="text-2xl">
                        <a href="https://github.com/amazinglySK" target={"_blank"}>
                            GITHUB
                        </a>
                    </Button>
                    <Button asChild variant="link" className="text-2xl">
                        <a href="/resume.pdf" target={"_blank"}>
                            RESUME
                        </a>
                    </Button>
                </div>
            </div>
        </div>
    );
}
