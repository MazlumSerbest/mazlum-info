import Footer from "@/components/footer";
import Header from "@/components/header";

export default function Experience() {
    return (
        <div className="flex flex-col min-h-screen place-items-center gap-4 px-4">
            <Header currentPage="experience" />
            <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-10">
                Experience
            </main>
            <Footer />
        </div>
    );
}
