import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
    currentPage: string;
};

export default function Header(props: Props) {
    const { currentPage } = props;

    return (
        <header className="flex flex-row w-screen justify-center text-zinc-500 gap-2 py-10 pt-8">
            <Button variant={currentPage == "about" ? "outline": "ghost"} asChild>
                <Link href="/about">About Me</Link>
            </Button>
            <Button variant={currentPage == "experience" ? "outline": "ghost"} asChild>
                <Link href="/experience">Experience</Link>
            </Button>
            <Button variant={currentPage == "projects" ? "outline": "ghost"} asChild>
                <Link href="/projects">Projects</Link>
            </Button>
        </header>
    );
}
