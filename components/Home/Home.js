import { useState } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import AsciiWave from "@components/AsciiWave/AsciiWave";
import ThemeToggle from "@components/ThemeToggle/ThemeToggle";

const LINKS = [
    { label: "GitHub", note: "my reservoir of code and projects", href: "https://github.com/amazinglySK", target: "_blank", rel: "noopener noreferrer" },
    { label: "Resume", note: "me, in a suit and tie", href: "/resume.pdf", target: "_blank" },
    { label: "Blog", note: "stylus, my archive of thoughts", href: "/blog" },
    { label: "Email", note: "say hi! reach out!", href: "mailto:krish183@msu.edu" },
];

export default function HomePage() {
    const [bio, setBio] = useState("short");

    return (
        // the wave shrinks to fit short screens (11.75rem = padding, caption and footer; 0.757 = the art's shape) but stops
        // at 32rem: any bigger and the gaps between its rows show as stripes. Larger screens grow the rem itself (_document.js).
        <div className="grid grid-cols-1 gap-6 md:min-h-[calc(100svh-9.25rem)] md:grid-cols-[minmax(0,1fr)_min(42%,32rem,max(18rem,calc((100svh-11.75rem)*0.757)))] md:content-center md:gap-16">
            <div className="flex flex-col gap-8 px-3 py-4 md:justify-center md:p-0">
                <div className="flex items-end gap-3 md:gap-5">
                    <Avatar className="size-14 md:size-19">
                        <AvatarImage src="/pfp.jpg" alt="Shashwat Krishna" className="object-cover" />
                        <AvatarFallback className="text-2xl">SK</AvatarFallback>
                    </Avatar>
                    <h1 className="text-4xl leading-none font-semibold tracking-tight md:text-5xl xl:text-6xl">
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
                        I study CS and math at{" "}
                        <a href="https://msu.edu" target="_blank" rel="noopener noreferrer">Michigan State</a>.
                        By day, I&apos;m a student intern at the{" "}
                        <a href="https://entrepreneurship.msu.edu" target="_blank" rel="noopener noreferrer">Burgess Institute</a>,
                        where clients bring the ideas and I help bring them to life.
                    </p>
                    {bio === "long" && (
                        <>
                            <p>
                                Master tinkerer, self-certified. I&apos;m curious about nearly everything, and
                                &ldquo;want to build something?&rdquo; works on me every time. So far that&apos;s led to
                                time series research (guessing where the squiggly line goes next) and agentic
                                applications (teaching software to run its own errands).
                            </p>
                            <p>
                                I also write on <Link href="/blog">stylus</Link>. Well, I did, forever ago. Any day now.
                            </p>
                        </>
                    )}
                </div>

                <blockquote className="max-w-prose text-lg text-muted-foreground italic [&_strong]:text-link [&_strong]:not-italic">
                    &ldquo;First part of your life you <strong>learn</strong>; second part you <strong>earn</strong>;
                    third part you <strong>return</strong>.&rdquo; Denzel Washington
                </blockquote>

                <nav aria-label="Links" className="flex flex-col gap-2.5 text-lg">
                    <p>Here are a few useful links:</p>
                    <ul className="flex flex-col gap-2">
                        {LINKS.map(({ label, note, ...link }) => (
                            <li key={label} className="flex gap-4">
                                <Link {...link} className="w-20 shrink-0">{label}</Link>
                                <span className="text-muted-foreground">{note}</span>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="mx-auto flex w-full max-w-lg flex-col gap-2">
                <AsciiWave className="block w-full" />
                <p className="px-3 text-sm text-muted-foreground md:px-0">
                    After Hokusai,{" "}
                    <a href="https://www.metmuseum.org/art/collection/search/45434" target="_blank" rel="noopener noreferrer">
                        <i>The Great Wave off Kanagawa</i>
                    </a>
                    , c. 1831
                </p>
            </div>
        </div>
    );
}
