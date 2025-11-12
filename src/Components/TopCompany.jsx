import { useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { cardData } from "../CardData";
import Scroolcard from "./Scroolcard";

export default function CompaniesCarousel() {
  const scrollRef = useRef(null);

  // Move left
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft -= 300;
    }
  };

  // Move right
  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft += 300;
    }
  };

  return (
    <div className="relative">
      <p className="text-xl font-bold text-center my-5">
        Top Companies hiring now
      </p>

      {/* Left Arrow */}


      {/* Scrollable Container */}
      <div className="relative  xl:mx-15 text-center">
        <div
          ref={scrollRef}
          className="flex    overflow-hidden snap-x snap-mandatory  scroll-smooth"
        >
          <button 
            onClick={scrollLeft}
            className="absolute left-10 sm:left-0 top-15 translate-y-1 border-1  border-gray-300  bg-white shadow-md rounded-full p-2 z-10"
          >
            <FaArrowLeft />  
          </button>

          {cardData.map((card, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-full snap-start xs:1/2 sm:w-1/3 md:w-1/3 lg:w-1/4 xl:w-1/5 "
            >
              <Scroolcard
                title={card.title}
                image={card.image}
                description={card.description}
              />
            </div>
          ))}
          {/* Right Arrow */}
          <button
            onClick={scrollRight}
            className="absolute right-10 sm:right-0  top-15 translate-y-1 border-1  border-gray-300  bg-white shadow-md rounded-full p-2 z-10"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>


    </div>
  );
}
