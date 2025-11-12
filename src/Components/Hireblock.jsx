import { useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import FeatureCard from "./FeatureCard";
import Button from "./Button";
import BgImage from "../assets/Images/featuredown.png"
import HireCard from "./HireCard";
import { allJobs } from '../AllJobsData';

export default function CompaniesCarousel() {
    const scrollRef = useRef(null);

    const scrollLeft = () => {
        scrollRef.current.scrollLeft -= 300;
    };

    const scrollRight = () => {
        scrollRef.current.scrollLeft += 300;
    };

    return (
        <div className="relative">
            <p className="text-2xl font-bold text-center my-5 ">
                Jobs Hiring Now
            </p>

            {/* Scrollable Container */}
            <div className="relative lg:mx-20   ">
                <button
                    onClick={scrollLeft}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-2  rounded-full shadow-md z-10"
                >
                    <FaArrowLeft />
                </button>

                <div
                    ref={scrollRef}
                    className="flex py-10  overflow-hidden scroll-smooth snap-x snap-mandatory  "
                >
                    {allJobs.map((card) => (
                        <div
                            key={card.id}
                            className="flex-shrink-0 w-full md:w-1/2 xl:w-1/4 snap-start"
                        >
                            <HireCard
                                name={card.title}
                               
                                company={card.company}
                                location={card.location}
                                type={card.type}
                                
                               

                            />
                        </div>
                    ))}

                </div>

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
