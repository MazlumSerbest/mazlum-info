import Footer from "@/components/footer";
import Header from "@/components/header";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SewingPinIcon } from "@radix-ui/react-icons";

export default function Experience() {
    return (
        <div className="flex flex-col min-h-screen place-items-center gap-4 px-4">
            <Header currentPage="experience" />
            <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            Corm IT{" "}
                            <span className="font-semibold tracking-tighter text-sm text-muted-foreground">
                                NOV 2020 -
                            </span>
                        </CardTitle>
                        <CardDescription>
                            Senior Software Developer
                        </CardDescription>
                        <CardDescription className="flex flex-row items-center text-xs gap-1">
                            <SewingPinIcon className="w-3 h-3" />
                            Istanbul
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                        <div className="flex flex-row gap-2">
                            <span className="h-1.5 w-1.5 translate-y-1.5 rounded-full bg-green-300" />
                            <p className="flex-1 text-sm">
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit, sed do eiusmod tempor
                                incididunt ut labore et dolore magna aliqua. Ut
                                enim ad minim veniam, quis nostrud exercitation
                                ullamco laboris nisi ut aliquip ex ea commodo
                                consequat.
                            </p>
                        </div>
                        <div className="flex flex-row gap-2">
                            <span className="h-1.5 w-1.5 translate-y-1.5 rounded-full bg-green-300" />
                            <p className="flex-1 text-sm">
                                Duis aute irure dolor in reprehenderit in
                                voluptate velit esse cillum dolore eu fugiat
                                nulla pariatur. Excepteur sint occaecat
                                cupidatat non proident, sunt in culpa qui
                                officia deserunt mollit anim id est laborum.
                            </p>
                        </div>
                    </CardContent>
                </Card>
                <Separator />
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            DCube IT{" "}
                            <span className="font-semibold tracking-tighter text-sm text-muted-foreground">
                                OCT 2019 - NOV 2020
                            </span>
                        </CardTitle>
                        <CardDescription>Software Developer</CardDescription>
                        <CardDescription className="flex flex-row items-center text-xs gap-1">
                            <SewingPinIcon className="w-3 h-3" />
                            Izmir
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                        <div className="flex flex-row gap-2">
                            <span className="h-1.5 w-1.5 translate-y-1.5 rounded-full bg-green-300" />
                            <p className="flex-1 text-sm">
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit, sed do eiusmod tempor
                                incididunt ut labore et dolore magna aliqua. Ut
                                enim ad minim veniam, quis nostrud exercitation
                                ullamco laboris nisi ut aliquip ex ea commodo
                                consequat.
                            </p>
                        </div>
                        <div className="flex flex-row gap-2">
                            <span className="h-1.5 w-1.5 translate-y-1.5 rounded-full bg-green-300" />
                            <p className="flex-1 text-sm">
                                Duis aute irure dolor in reprehenderit in
                                voluptate velit esse cillum dolore eu fugiat
                                nulla pariatur. Excepteur sint occaecat
                                cupidatat non proident, sunt in culpa qui
                                officia deserunt mollit anim id est laborum.
                            </p>
                        </div>
                    </CardContent>
                </Card>
                <Separator />
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            Corm IT{" "}
                            <span className="font-semibold tracking-tighter text-sm text-muted-foreground">
                                JUN 2015 - DEC 2017
                            </span>
                        </CardTitle>
                        <CardDescription>Software Developer</CardDescription>
                        <CardDescription className="flex flex-row items-center text-xs gap-1">
                            <SewingPinIcon className="w-3 h-3" />
                            Istanbul
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                        <div className="flex flex-row gap-2">
                            <span className="h-1.5 w-1.5 translate-y-1.5 rounded-full bg-green-300" />
                            <p className="flex-1 text-sm">
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit, sed do eiusmod tempor
                                incididunt ut labore et dolore magna aliqua. Ut
                                enim ad minim veniam, quis nostrud exercitation
                                ullamco laboris nisi ut aliquip ex ea commodo
                                consequat.
                            </p>
                        </div>
                        <div className="flex flex-row gap-2">
                            <span className="h-1.5 w-1.5 translate-y-1.5 rounded-full bg-green-300" />
                            <p className="flex-1 text-sm">
                                Duis aute irure dolor in reprehenderit in
                                voluptate velit esse cillum dolore eu fugiat
                                nulla pariatur. Excepteur sint occaecat
                                cupidatat non proident, sunt in culpa qui
                                officia deserunt mollit anim id est laborum.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </main>
            <Footer />
        </div>
    );
}
