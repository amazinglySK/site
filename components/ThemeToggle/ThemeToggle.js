import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }) {
    const { resolvedTheme, setTheme } = useTheme();
    // the theme is unknown during prerender, so the label waits for mount to avoid a hydration mismatch
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const dark = resolvedTheme === "dark";

    return (
        <Button
            variant="outline"
            size="icon-lg"
            className={cn("rounded-full", className)}
            aria-label={mounted ? `Switch to ${dark ? "light" : "dark"} theme` : "Toggle theme"}
            onClick={() => setTheme(dark ? "light" : "dark")}
        >
            {/* both icons render; CSS shows the right one, so the first paint is already correct */}
            <Moon className="size-5 dark:hidden" aria-hidden="true" />
            <Sun className="hidden size-5 dark:block" aria-hidden="true" />
        </Button>
    );
}
