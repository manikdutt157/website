import React from "react";
import Image1 from "../assets/image.jpg";
import { BsLink } from "react-icons/bs";

const cardData = [
  {
    id: 1,
    image: Image1,
    title: "Mountain Sunset",
    description: "A beautiful sunset over the mountains.",
    link: "https://example.com", // Add your blog/article link
  },
];

const Card = () => {
  return (
    <div className="flex justify-center items-center flex-wrap gap-6">
      {cardData.map((card) => (
        <div
          key={card.id}
          className="relative max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white transform hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          {/* Image */}
          <div className="relative">
            <img
              className="w-full h-64 object-cover"
              src={card.image}
              alt={card.title}
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <a
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-white font-medium hover:underline"
              >
                Read More <BsLink className="ml-2 w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
              </a>
            </div>
          </div>

          {/* Card Content */}
          <div className="px-6 py-4">
            <h2 className="font-bold text-xl text-gray-800 mb-2">
              {card.title}
            </h2>
            <p className="text-gray-600 text-sm">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
