"use client";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";

export default function Footer() {
    const router = useRouter();
    let clickCount = 0;

    const handleClick = () => {
        clickCount++;
        confetti({
            origin: { y: 1 },
        });

        if (clickCount % 5 == 0) {
            clickCount = 0;
            router.push("https://www.youtube.com/watch?v=izGwDsrQ1eQ");
        }
    };

    return (
        <footer className="flex justify-center text-zinc-500 text-xs p-3 select-none">
            <span onClick={handleClick}>{new Date().getFullYear()} © Mazlum Serbest</span>
        </footer>
    );
}
