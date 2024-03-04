import Footer from "@/components/footer";
import Header from "@/components/header";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    GitHubLogoIcon,
    LinkedInLogoIcon,
    SewingPinIcon,
} from "@radix-ui/react-icons";
import { Send } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function About() {
    return (
        <div className="flex flex-col min-h-screen place-items-center gap-4 px-4">
            <Header currentPage="about" />
            <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-10">
                <Card className="px-8">
                    <CardHeader className="place-items-center">
                        <CardTitle className="text-xl text-center">
                            <Image
                                src="/favicon-32x32.png"
                                width={96}
                                height={96}
                                alt="Mazlum Serbest"
                                className="m-auto mb-3 rounded-full shadow border border-zinc-500/50"
                            />
                            Mazlum Serbest
                        </CardTitle>
                        <CardDescription className="text-center">Full Stack Developer</CardDescription>
                        <CardDescription className="flex flex-row items-center text-center text-xs gap-1">
                            <SewingPinIcon className="w-3 h-3" />
                            Istanbul, Turkey
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-row items-center justify-center">
                                <Button
                                    variant="link"
                                    className="text-zinc-500 text-xs h-4 p-0"
                                    asChild
                                >
                                    <Link
                                        href="https://github.com/MazlumSerbest"
                                        target="_blank"
                                    >
                                        <GitHubLogoIcon className="w-4 h-4 mr-2" />
                                        github.com/MazlumSerbest
                                    </Link>
                                </Button>
                            </div>
                            <div className="flex flex-row items-center justify-center">
                                <Button
                                    variant="link"
                                    className="text-zinc-500 text-xs h-4 p-0"
                                    asChild
                                >
                                    <Link
                                        href="https://linkedin.com/in/mazlum-serbest"
                                        target="_blank"
                                    >
                                        <LinkedInLogoIcon className="w-4 h-4 mr-2" />
                                        linkedin.com/in/mazlum-serbest
                                    </Link>
                                </Button>
                            </div>
                            <div className="flex flex-row items-center justify-center">
                                <Button
                                    variant="link"
                                    className="text-zinc-500 text-xs h-4 p-0"
                                    asChild
                                >
                                    <Link href="mailto:mazlumserbest93@gmail.com">
                                        <Send
                                            strokeWidth="2.5px"
                                            className="w-4 h-4 mr-2"
                                        />
                                        mazlumserbest93@gmail.com
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <p className="text-sm text-zinc-500 text-justify indent-4">
                    Hey, I have gained more than 5 years of experience working
                    in small IT companies in Turkey. During this time, my main
                    focus has been on using JavaScript, SQL, and C# languages. I
                    have worked closely with clients to understand their
                    specific needs and provide customized solutions. I’m
                    flexible and worked on multiple projects simultaneously with
                    teams of 3-4.
                </p>
            </main>
            <Footer />
        </div>
    );
}
