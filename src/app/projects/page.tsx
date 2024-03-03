import Footer from "@/components/footer";
import Header from "@/components/header";

export default function Projects() {
    return (
        <div className="flex flex-col min-h-screen gap-4">
            <Header currentPage="projects" />
            <main className="flex-1 flex flex-col items-center justify-between">
                Projects
            </main>
            <Footer />
        </div>
    );
}
