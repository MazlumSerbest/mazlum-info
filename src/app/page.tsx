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

export default function Home() {
    return (
        <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-10">
            <Card className="px-4 sm:px-8">
                <CardHeader className="place-items-center">
                    <CardTitle className="text-xl text-center text-zinc-700">
                        <Image
                            src="/images/profile-3.jpg"
                            width={128}
                            height={128}
                            alt="Mazlum Alp Serbest"
                            className="m-auto mb-3 rounded-full shadow border border-zinc-500/40 bg-zinc-100"
                        />
                        Mazlum Alp Serbest
                    </CardTitle>
                    <CardDescription className="text-center">
                        Full Stack Developer
                    </CardDescription>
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
                                    href="https://linkedin.com/in/mazlum-alp-serbest"
                                    target="_blank"
                                >
                                    <LinkedInLogoIcon className="w-4 h-4 mr-2" />
                                    linkedin.com/in/mazlum-alp-serbest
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

            {/* <p className="text-sm text-zinc-700 text-justify indent-4">
                Donec ut elit sem. Donec a dolor sem. Nunc at erat sagittis
                lorem gravida blandit nec a diam. Vestibulum ante ipsum primis
                in faucibus orci luctus et ultrices posuere cubilia curae; Duis
                sodales massa id metus interdum, sit amet egestas augue lacinia.
                Suspendisse vehicula rutrum purus, vitae efficitur augue
                interdum nec. Nullam luctus, felis in sodales eleifend, lorem
                turpis tincidunt nisl, at placerat odio urna et lacus. Integer
                imperdiet ipsum vitae justo tempus, eu dictum tortor molestie.
                Nullam quis eleifend turpis, ac eleifend nibh. Pellentesque
                lobortis leo nec magna fermentum, at consequat libero sagittis.
                Duis cursus sollicitudin malesuada. Ut nulla metus, sollicitudin
                eget cursus at, eleifend sit amet dolor. Maecenas efficitur ante
                at semper ornare. Aenean nisi orci, blandit non purus vitae,
                tempor vehicula diam.
            </p> */}
        </main>
    );
}
