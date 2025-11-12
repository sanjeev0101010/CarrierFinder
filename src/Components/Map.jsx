import React from "react";

const MapEmbed = ({ lat = 40.748817, lng = -73.985428, zoom = 15 }) => {
  const src = `https://www.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
  return (
    <div className="  border-1 border-gray-300  rounded-2xl mt-10 relative w-full pb-[56.25%]">
      <iframe
        src={src}
        className="absolute top-0 left-0 p-5 w-full h-full border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Embedded Google Map"
      />
    </div>
  );
};

export default MapEmbed;
