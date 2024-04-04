import { Separator } from "@/components/ui/separator";
import ExperienceCard from "@/components/experienceCard";

export default function Experience() {
    return (
        <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-4">
            <ExperienceCard
                company="Corm IT"
                date="NOV 2020 - AUG 2023"
                title="Senior Software Developer"
                city="Istanbul, Turkey"
                descriptionList={[
                    "I had the responsibility of developing and designing the database for a Learning Management System used to train employees. This system was built using RazorASP.NET Core and SQLite.",
                    "I also contributed to the development of a WCF service that facilitated the integration between an Enterprise Resource Planning application and the E-Commerce infrastructure. This service ensured smooth communication of product, order, and customer data by using the application's API.",
                    "I was involved in developing and fixing issues in the widely used Enterprise Resource Planning software that our clients relied on.",
                    "I participated in the redevelopment of the sales module within the Enterprise Resource Planning software.",
                ]}
                technologies={[
                    "JavaScript",
                    "HTML",
                    "CSS",
                    "C#",
                    "ASP.NET Core",
                    "WCF",
                    "Razor Pages",
                    "SQLite",
                    "Microsoft SQL",
                    "Bootstrap 5",
                ]}
            />
            <Separator />
            <ExperienceCard
                company="DCube IT"
                date="OCT 2019 - NOV 2020"
                title="Software Developer"
                city="Izmir, Turkey"
                descriptionList={[
                    "I designed and developed a vendor panel that allows companies' customers to purchase and sell Acronis backup plans. The panel was created using ReactJS, and the database was designed using the Sequelize library.",
                    "Additionally, I worked on developing Content Management Systems and websites using PHP Laravel.",
                ]}
                technologies={[
                    "JavaScript",
                    "HTML",
                    "CSS",
                    "React",
                    "Node.js",
                    "Bootstrap 4",
                    "PHP",
                    "Laravel",
                    "MySQL",
                    "Sequelize",
                ]}
            />
            <Separator />
            <ExperienceCard
                company="Corm IT"
                date="JUN 2015 - DEC 2017"
                title="Software Developer"
                city="Istanbul, Turkey"
                descriptionList={[
                    "I took part in designing and managing the SQL database for a cloud-based Enterprise Resource Planning software solution.",
                    "Additionally, I was responsible for designing and developing user interface pages for the same cloud-based Enterprise Resource Planning software.",
                    "I also developed a cloud-based Point of Sale System for our customers stores, including the integration of the system with Verifone devices using web sockets.",
                    "Furthermore, I contributed to the development and bug fixing of a specialized JavaScript library that was created for internal projects.",
                    "In addition to the above, I have designed and developed websites for various companies using JavaScript, HTML, and CSS.",
                ]}
                technologies={[
                    "JavaScript",
                    "HTML",
                    "CSS",
                    "C#",
                    "WCF",
                    "Microsoft SQL",
                ]}
            />
        </main>
    );
}
