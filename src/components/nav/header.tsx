"use client"
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Header() {
    const pathName = usePathname();

    return (
        <header className="flex flex-row w-full justify-center text-zinc-500 gap-2 py-6 pt-8">
            <Button variant={pathName == "/" || pathName == "" ? "outline": "ghost"} asChild>
                <Link href="/">About Me</Link>
            </Button>
            <Button variant={pathName == "/experience" ? "outline": "ghost"} asChild>
                <Link href="/experience">Experience</Link>
            </Button>
            <Button variant={pathName == "/projects" ? "outline": "ghost"} asChild>
                <Link href="/projects">Projects</Link>
            </Button>
        </header>
    );
}
