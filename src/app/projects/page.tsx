import ProjectCard from "@/components/projectCard";
import { Separator } from "@/components/ui/separator";

export default function Projects() {
    return (
        <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-6">
            {/* <h4 className="text-lg font-semibold text-zinc-700">My latest projects</h4> */}
            <ProjectCard
                position="left"
                title="NFR Appliance Track"
                // description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sagittis lorem ac pulvinar lacinia. In tristique nec quam ornare aliquet."
                image="/images/projects/nfr.png"
            />
            <Separator />
            <ProjectCard
                position="right"
                title="DCube Acronis Dealer Panel"
                description="On Development"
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
