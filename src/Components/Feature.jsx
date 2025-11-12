import { useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import CompanyData from '../Company-Data';
import FeatureCard from "./FeatureCard";
import Button from "./Button";
import BgImage from "../assets/Images/featuredown.png"
import { useNavigate } from "react-router-dom";

export default function CompaniesCarousel() {
  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const scrollLeft = () => {
    scrollRef.current.scrollLeft -= 300;
  };

  const scrollRight = () => {
    scrollRef.current.scrollLeft += 300;
  };

  return (
    <div className="relative">
      <p className="text-xl font-bold text-center my-5 ">
        Featured companies actively hiring
      </p>

      {/* Scrollable Container */}
      <div className="relative lg:mx-20  px-5 ">
        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-2  rounded-full shadow-md z-10"
        >
          <FaArrowLeft />
        </button>

        <div
          ref={scrollRef}
          className="flex   overflow-x-hidden scroll-smooth snap-x snap-mandatory  "
        >
          {CompanyData.map((card) => (
            <div
              key={card.id}
              className="flex-shrink-0 justify-items-center-safe w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 snap-start"
            >
              <FeatureCard
                name={card.name}
                image={card.image}
                description={card.description}
                location={card.location}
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
      <div className=" text-center my-10">
        <Button className="bg-blue-700 font-bold text-white hover:border-1 rounded-full px-4 py-2 hover:bg-amber-50 hover:text-black transition duration-300"  onClick={() => navigate("/Employers")}>
          View all companies
        </Button>
      </div>
     <div className="my-5">
  <img 
    className="sm:block md:mx-auto hidden h-40" 
    src={BgImage} 
    alt="Background"
  />
</div>


    </div>
  );
}
