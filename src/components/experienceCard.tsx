import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "./ui/badge";
import { SewingPinIcon } from "@radix-ui/react-icons";

type Props = {
    company: string;
    date: string;
    title: string;
    city: string;
    descriptionList: string[];
    technologies: string[];
};

export default function ExperienceCard({
    company,
    date,
    title,
    city,
    descriptionList = [],
    technologies = [],
}: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base text-zinc-700">
                    {company}
                    <span className="font-semibold tracking-tighter text-sm text-muted-foreground ml-2">
                        {date}
                    </span>
                </CardTitle>
                <CardDescription>{title}</CardDescription>
                <CardDescription className="flex flex-row items-center text-xs gap-1">
                    <SewingPinIcon className="w-3 h-3" />
                    {city}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                {descriptionList.map((desc, index) => (
                    <div key={index} className="flex flex-row gap-2">
                        <span className="h-1.5 w-1.5 translate-y-1.5 rounded-full bg-green-300" />
                        <p className="flex-1 text-sm  text-zinc-800">{desc}</p>
                    </div>
                ))}
            </CardContent>
            <CardFooter>
                <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                        <Badge key={index} variant="outline" className="font-light text-zinc-700">
                            {tech}
                        </Badge>
                    ))}
                </div>
            </CardFooter>
        </Card>
    );
}
