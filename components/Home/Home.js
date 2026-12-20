import { useState } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import AsciiWave from "@components/AsciiWave/AsciiWave";
import ThemeToggle from "@components/ThemeToggle/ThemeToggle";

export default function HomePage({ posts }) {
    const [bio, setBio] = useState("short");

    return (
        <div className="grid gap-4 grid-cols-1 rounded-3xl border bg-frame p-3 md:min-h-[calc(100svh-8rem)] md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:p-4">
            <Card className="gap-8 rounded-2xl px-6 py-8 shadow-none md:px-12 md:py-12">
                <div className="flex items-center gap-3 md:gap-5">
                    <Avatar className="size-14 md:size-19">
                        <AvatarImage src="/pfp.jpg" alt="Shashwat Krishna" className="object-cover" />
                        <AvatarFallback className="text-2xl">SK</AvatarFallback>
                    </Avatar>
                    <h1 className="text-3xl leading-none font-semibold tracking-tight md:text-5xl">
                        Hi, I&apos;m <span className="text-primary">Shashwat</span>
                    </h1>
                    <ThemeToggle className="ml-auto self-start" />
                </div>

                <div className="flex max-w-prose flex-col gap-3.5 text-lg md:text-xl">
                    <ToggleGroup
                        type="single"
                        variant="outline"
                        size="sm"
                        spacing={1.5}
                        value={bio}
                        // Radix sends "" when the pressed item is clicked again; keep one selected
                        onValueChange={(v) => v && setBio(v)}
                        aria-label="Bio length"
                    >
                        <ToggleGroupItem value="short" className="rounded-full px-3.5">Short</ToggleGroupItem>
                        <ToggleGroupItem value="long" className="rounded-full px-3.5">Long</ToggleGroupItem>
                    </ToggleGroup>
                    <p>
                        CS &amp; Math at{" "}
                        <a href="https://msu.edu" target="_blank" rel="noopener noreferrer">Michigan State</a>{" "}
                        and a freelance developer in East Lansing, MI.
                    </p>
                    {bio === "long" && (
                        <p>
                            I like taking loose ideas all the way to shipped software. I write on{" "}
                            <Link href="/blog">stylus</Link>, sometimes. If you have a project in mind, I&apos;d
                            love to hear about it.
                        </p>
                    )}
                </div>

                <section>
                    <h2 className="mb-1.5 text-sm font-semibold text-muted-foreground">Writing on stylus</h2>
                    <ul>
                        {posts.map((p) => (
                            <li key={p.slug} className="border-t">
                                <Link
                                    href={`/blog/${p.slug}`}
                                    className="flex justify-between gap-4 py-3 text-xl text-foreground hover:text-link"
                                >
                                    {p.title}
                                    <small className="pt-1 text-sm whitespace-nowrap text-muted-foreground">
                                        {p.tag && `${p.tag} · `}
                                        {p.readingTime} min
                                    </small>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <blockquote className="max-w-prose text-lg text-muted-foreground italic [&_strong]:text-link [&_strong]:not-italic">
                    &ldquo;First part of your life you <strong>learn</strong>; second part you <strong>earn</strong>;
                    third part you <strong>return</strong>.&rdquo; Denzel Washington
                </blockquote>

                <nav aria-label="Links" className="mt-auto flex flex-wrap gap-x-6.5 gap-y-2.5 text-lg">
                    <a href="https://github.com/amazinglySK" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="/resume.pdf" target="_blank">Resume</a>
                    <Link href="/blog">Blog</Link>
                    <a href="mailto:krish183@msu.edu">Email</a>
                </nav>
            </Card>

            <Card className="order-first gap-0 overflow-hidden rounded-2xl py-0 shadow-none md:order-none">
                <AsciiWave className="block h-0 min-h-[58vh] w-full flex-1 md:min-h-130" />
                <p className="px-5.5 pb-4 text-sm text-muted-foreground">
                    After Hokusai, <i>The Great Wave off Kanagawa</i>, c. 1831
                </p>
            </Card>
        </div>
    );
}
