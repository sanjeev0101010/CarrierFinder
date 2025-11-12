import { useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { blogPosts } from "../Blogdata";
import Insightcard from "./Insightcard";


export default function BlogCarousel() {
    const scrollRef = useRef(null);

    const scrollLeft = () => {
        scrollRef.current.scrollLeft -= 300;
    };

    const scrollRight = () => {
        scrollRef.current.scrollLeft += 300;
    };

    return (
        <div className="relative  md:w-7/10">
           

            <div className="relative  ">
                {/* Left Scroll Button */}
                <button
                    onClick={scrollLeft}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10"
                >
                    <FaArrowLeft />
                </button>

                {/* Scrollable Container */}
                <div
                    ref={scrollRef}
                    className="flex overflow-x-hidden scroll-smooth snap-x snap-mandatory"
                >
                    {blogPosts.map((post) => (
                        <div
                            key={post.id}
                            className="flex-shrink-0 w-full sm:w-1/1 md:w-1/1 lg:w-1/2 xl:w-1/3 p-2 snap-start"
                        >
                            <Insightcard post={post} />
                        </div>
                    ))}

                </div>

                {/* Right Scroll Button */}
                <button
                    onClick={scrollRight}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10"
                >
                    <FaArrowRight />
                </button>
            </div>
        </div>
    );
}
