import { useState } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import AsciiWave from "@components/AsciiWave/AsciiWave";
import ThemeToggle from "@components/ThemeToggle/ThemeToggle";

const PARTS = [
    {
        title: "Learn",
        gif: "eurFuCy8b1t6mwYtfo",
        text: "By taking things apart, building new ones, and writing down what I think along the way.",
        links: [
            { label: "GitHub", href: "https://github.com/amazinglySK", target: "_blank", rel: "noopener noreferrer" },
            { label: "Blog", href: "/blog" },
        ],
    },
    {
        title: "Earn",
        gif: "7E8tiGcPf1G78dMXRf",
        text: "Early days. Here's me in a suit and tie, on paper.",
        links: [{ label: "Resume", href: "/resume.pdf", target: "_blank" }],
    },
    {
        title: "Return",
        gif: "J1oMAgbZwB4KbLjBz6",
        text: "Work in progress. If you have ideas for me, say hi!",
        links: [{ label: "Email", href: "mailto:krish183@msu.edu" }],
    },
];

export default function HomePage() {
    const [bio, setBio] = useState("short");

    return (
        <>
            {/* the wave shrinks to fit short screens (14.25rem = padding, caption and footer; 0.757 = the art's shape) but stops
                at 32rem: any bigger and the gaps between its rows show as stripes. Larger screens grow the rem itself (_document.js). */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_min(42%,32rem,max(18rem,calc((100svh-14.25rem)*0.757)))] md:gap-16">
                <div className="flex flex-col gap-8 py-4 md:p-0">
                    <div className="flex items-end gap-3 lg:gap-5">
                        <Avatar className="size-14 lg:size-19">
                            <AvatarImage src="/pfp.jpg" alt="Shashwat Krishna" className="object-cover" />
                            <AvatarFallback className="text-2xl">SK</AvatarFallback>
                        </Avatar>
                        <h1 className="text-4xl leading-none font-semibold tracking-tight lg:text-5xl xl:text-6xl">
                            Hi, I&apos;m <span className="text-primary">Shashwat</span>
                        </h1>
                        <ThemeToggle className="ml-auto self-start" />
                    </div>

                    <div className="flex max-w-prose flex-col gap-3.5">
                        <ToggleGroup
                            type="single"
                            variant="outline"
                            size="lg"
                            spacing={1.5}
                            value={bio}
                            // Radix sends "" when the pressed item is clicked again; keep one selected
                            onValueChange={(v) => v && setBio(v)}
                            aria-label="Bio length"
                        >
                            <ToggleGroupItem value="short" className="rounded-full px-4 text-[length:inherit]">Short</ToggleGroupItem>
                            <ToggleGroupItem value="long" className="rounded-full px-4 text-[length:inherit]">Long</ToggleGroupItem>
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
                </div>

                <div className="mx-auto flex w-full max-w-lg flex-col gap-2">
                    <AsciiWave className="block w-full" />
                    <p className="text-sm text-muted-foreground">
                        After Hokusai,{" "}
                        <a href="https://www.metmuseum.org/art/collection/search/45434" target="_blank" rel="noopener noreferrer">
                            <i>The Great Wave off Kanagawa</i>
                        </a>
                        , c. 1831
                    </p>
                </div>
            </div>

            <section className="mt-12 flex flex-col gap-14 border-t border-muted-foreground/40 pt-12 pb-4 md:mt-16 md:gap-20 md:pt-16 md:pb-0">
                <figure className="flex flex-col gap-6">
                    <p className="text-muted-foreground">Words I live by (I try 😓)</p>
                    {/* the negative indent hangs the opening quote mark in the margin */}
                    <blockquote className="indent-[-0.42em] font-serif text-4xl leading-tight text-pretty md:text-5xl md:leading-tight xl:text-6xl xl:leading-tight [&_em]:text-link">
                        &ldquo;First part of your life you <em>learn</em>; second part you <em>earn</em>; third part
                        you <em>return</em>.&rdquo;
                    </blockquote>
                    <figcaption>
                        <a href="https://www.instagram.com/share/Kx6sEj368" target="_blank" rel="noopener noreferrer" className="text-muted-foreground underline decoration-muted-foreground/50 decoration-1 underline-offset-4 hover:text-link hover:decoration-current">Denzel Washington</a>
                    </figcaption>
                </figure>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-16">
                    {PARTS.map(({ title, gif, text, links }) => (
                        <div key={title} className="flex flex-col gap-3">
                            {/* decorative, so no alt text; visitors who turned animations off get the still frame */}
                            <picture>
                                <source media="(prefers-reduced-motion: reduce)" srcSet={`https://media.giphy.com/media/${gif}/giphy_s.gif`} />
                                <img src={`https://media.giphy.com/media/${gif}/giphy.webp`} alt="" width={480} height={270} loading="lazy" className="mb-2 aspect-video w-full object-cover" />
                            </picture>
                            <h2 className="font-serif text-4xl text-link italic">{title}</h2>
                            <p className="text-pretty text-muted-foreground">{text}</p>
                            <ul className="flex gap-5">
                                {links.map(({ label, ...link }) => (
                                    <li key={label}>
                                        <Link {...link} className="text-foreground underline decoration-muted-foreground/50 decoration-1 underline-offset-4 hover:text-link hover:decoration-current">{label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
