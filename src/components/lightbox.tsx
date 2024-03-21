import Lightbox, { SlideImage } from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";

type Props = {
    slides: SlideImage[];
    open: boolean;
    index: number;
    setOpen: (open: boolean) => void;
}

export default function LightBox({
    slides = [],
    open = false,
    index = 0,
    setOpen,
}: Props) {

    return (
        <Lightbox
            open={open}
            close={() => setOpen(false)}
            index={index}
            plugins={[Thumbnails, Captions, Counter]}
            controller={{ closeOnBackdropClick: true }}
            styles={{ container: { backgroundColor: "rgba(0, 0, 0, .8)" } }}
            counter={{ container: { style: { top: 0 } } }}
            slides={slides}
        />
    );
}
