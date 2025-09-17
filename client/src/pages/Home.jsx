import React from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero / Blogs Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 p-8">
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-md bg-black/40"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Heading */}
          <h1 className="font-extrabold text-4xl md:text-5xl text-white text-center mb-10 drop-shadow-lg">
            Latest Blogs ✍️
          </h1>

          {/* Blog Cards Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, index) => (
              <Card key={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Home;
