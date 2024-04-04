import Image from "next/image";
import { Badge } from "./ui/badge";

type Props = {
    position: string;
    title: string;
    description?: string;
    technologies?: string[];
    image: string;
    onClick?: () => void;
};

export default function ProjectCard({
    position = "left",
    title = "",
    description = "",
    technologies = [],
    image,
    onClick,
}: Props) {
    return (
        <div
            className="grid md:grid-cols-2 grid-cols-1 place-items-center items-center gap-8"
        >
            <div className="flex flex-col p-2 gap-1">
                <h6 className="text-base font-semibold text-zinc-700">
                    {title}
                </h6>
                {description && (
                    <p className="text-sm font-light text-zinc-400">
                        {description}
                    </p>
                )}
                {technologies && (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {technologies.map((tech, index) => (
                            <Badge key={index} variant="outline" className="font-light text-zinc-700">
                                {tech}
                            </Badge>
                        ))}
                    </div>
                )}
            </div>
            <Image
                src={image}
                width={360}
                height={270}
                className={
                    "rounded-lg border border-zinc-100 bg-zinc-100 shadow cursor-zoom-in" +
                    (position === "right" ? " md:order-first" : "")
                }
                alt={title}
                onClick={onClick}
            />
        </div>
    );
}
