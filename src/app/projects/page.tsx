import ProjectCard from "@/components/projectCard";
import { Separator } from "@/components/ui/separator";

export default function Projects() {
    return (
        <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-6">
            {/* <h4 className="text-lg font-semibold text-zinc-700">My latest projects</h4> */}
            <ProjectCard
                position="left"
                title="NFR Appliance Track"
                description="The customized management panel used by NFR Information and Security company for appliance and license tracking."
                image="/images/projects/nfr.png"
            />
            <Separator />
            <ProjectCard
                position="right"
                title="DCube Acronis Dealer Panel"
                description="The dealer management panel created for DCube Information company using the Acronis Cloud backup system’s API. (On Development Stage)"
                // description="Praesent ac diam id erat imperdiet ultricies. Duis posuere sapien eu nisi tempus imperdiet. Morbi scelerisque urna nibh, in molestie dui cursus imperdiet."
                image="/images/projects/dcube.png"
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
