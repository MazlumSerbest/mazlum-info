"use client";
import { useState } from "react";
import ProjectCard from "@/components/projectCard";
import { Separator } from "@/components/ui/separator";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";

export default function Projects() {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    return (
        <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-6">
            <Lightbox
                open={open}
                close={() => setOpen(false)}
                index={index}
                plugins={[Thumbnails, Captions, Counter]}
                controller={{ closeOnBackdropClick: true }}
                styles={{ container: { backgroundColor: "rgba(0, 0, 0, .8)" } }}
                counter={{ container: { style: { top: 0 } } }}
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
                ]}
            />
            {/* <h4 className="text-lg font-semibold text-zinc-700">My latest projects</h4> */}
            <ProjectCard
                position="left"
                title="NFR Appliance Track"
                description="The customized management panel used by NFR Information and Security company for appliance and license tracking."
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
                // description="Praesent ac diam id erat imperdiet ultricies. Duis posuere sapien eu nisi tempus imperdiet. Morbi scelerisque urna nibh, in molestie dui cursus imperdiet."
                image="/images/projects/dbackup.png"
                onClick={() => {
                    setIndex(2);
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
