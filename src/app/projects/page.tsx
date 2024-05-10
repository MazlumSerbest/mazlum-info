"use client";
import { useState } from "react";
import LightBox from "@/components/lightbox";
import ProjectCard from "@/components/projectCard";
import { Separator } from "@/components/ui/separator";

export default function Projects() {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    return (
        <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-6">
            <LightBox
                open={open}
                index={index}
                setOpen={setOpen}
                slides={[
                    {
                        src: "/images/projects/nfr.png",
                        alt: "NFR Appliance Track",
                        description: "NFR Appliance Track",
                    },
                    {
                        src: "/images/projects/nfr2.png",
                        alt: "NFR Appliance Track",
                        description: "NFR Appliance Track",
                    },
                    {
                        src: "/images/projects/dbackup.png",
                        alt: "DBackup Dealer Panel",
                        description: "DBackup Acronis Dealer Panel",
                    },
                    {
                        src: "/images/projects/dbackup2.png",
                        alt: "DBackup Dealer Panel",
                        description: "DBackup Acronis Dealer Panel",
                    },
                    {
                        src: "/images/projects/esb.png",
                        alt: "EgeSiber File and Password Manager",
                        description: "EgeSiber File and Password Manager",
                    },
                    {
                        src: "/images/projects/esb2.png",
                        alt: "EgeSiber File and Password Manager",
                        description: "EgeSiber File and Password Manager",
                    },
                    {
                        src: "/images/projects/esb3.png",
                        alt: "EgeSiber File and Password Manager",
                        description: "EgeSiber File and Password Manager",
                    },
                ]}
            />

            <ProjectCard
                position="left"
                title="NFR Appliance Track"
                description="The customized management panel used by NFR Information and Security company for appliance and license tracking."
                technologies={[
                    "Typescript",
                    "React",
                    "Node.js",
                    "Next.js",
                    "Postgres",
                    "Prisma",
                    "TailwindCSS",
                ]}
                image="/images/projects/nfr.png"
                onClick={() => {
                    setIndex(0);
                    setOpen(true);
                }}
            />
            <Separator />
            <ProjectCard
                position="right"
                title="DBackup Acronis Dealer Panel"
                description="The dealer management panel created for DCube Information company using the Acronis Cloud backup system’s API. (On Development Stage)"
                technologies={[
                    "Typescript",
                    "React",
                    "Node.js",
                    "Next.js",
                    // "Postgres",
                    "Prisma",
                    "TailwindCSS",
                    "Radix UI",
                ]}
                image="/images/projects/dbackup.png"
                onClick={() => {
                    setIndex(2);
                    setOpen(true);
                }}
            />
            <Separator />
            <ProjectCard
                position="left"
                title="EgeSiber File and Password Manager"
                description="This panel is designed for EgeSiber Information Company to securely store and view client VPN configuration files and passwords."
                technologies={[
                    "Typescript",
                    "React",
                    "Node.js",
                    "Next.js",
                    "Postgres",
                    "Prisma",
                    "TailwindCSS",
                    "Radix UI",
                ]}
                image="/images/projects/esb.png"
                onClick={() => {
                    setIndex(4);
                    setOpen(true);
                }}
            />
            {/* <Separator />
            <ProjectCard
                position="left"
                title="Serrtekst Website"
                description="Duis eget viverra nulla, at volutpat urna. Quisque at ullamcorper felis, sed euismod eros."
                image="/images/nfr.png"
            /> */}
        </main>
    );
}
