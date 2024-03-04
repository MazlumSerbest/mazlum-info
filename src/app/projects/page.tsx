import Footer from "@/components/footer";
import Header from "@/components/header";

export default function Projects() {
    return (
        <div className="flex flex-col min-h-screen place-items-center gap-4 px-4">
            <Header currentPage="projects" />
            <main className="flex-1 flex flex-col place-items-center max-w-[600px] gap-4">
                <h6 className="text-lg">My latest projects</h6>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <h6 className="text-sm">Project 1</h6>
                        <p className="text-sm">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua. Ut enim ad minim veniam, quis
                            nostrud exercitation ullamco laboris nisi ut aliquip
                            ex ea commodo consequat.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h6 className="text-sm">Project 2</h6>
                        <p className="text-sm">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua. Ut enim ad minim veniam, quis
                            nostrud exercitation ullamco laboris nisi ut aliquip
                            ex ea commodo consequat.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h6 className="text-sm">Project 3</h6>
                        <p className="text-sm">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua. Ut enim ad minim veniam, quis
                            nostrud exercitation ullamco laboris nisi ut aliquip
                            ex ea commodo consequat.
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
