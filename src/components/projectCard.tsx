import Image from "next/image";

type Props = {
    position: string;
    title: string;
    description?: string;
    image: string;
    onClick?: () => void;
};

export default function ProjectCard(props: Props) {
    const { position, title, description, image, onClick } = props;

    return (
        <div className="grid md:grid-cols-2 grid-cols-1 place-items-center items-center gap-8" onClick={onClick}>
            <div className="flex flex-col p-2">
                <h6 className="text-base font-semibold text-zinc-700">
                    {title}
                </h6>
                {description && (
                    <p className="text-sm font-light text-zinc-400">
                        {description}
                    </p>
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
            />
        </div>
    );
}
