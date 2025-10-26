"use client";
import { useState } from "react";

export default function NewYorkPage() {
  const [active, setActive] = useState<"main" | "about" | "tourist">("main");

  return (
    <div className="flex flex-col items-center min-h-screen w-full">
      {/* Navigation */}
      <nav className="flex gap-6 mt-6 fixed top-4 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-lg shadow-md z-10">
        <button
          onClick={() => setActive("main")}
          className={`px-4 py-2 rounded font-medium transition ${
            active === "main" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Main City
        </button>
        <button
          onClick={() => setActive("about")}
          className={`px-4 py-2 rounded font-medium transition ${
            active === "about" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          About
        </button>
        <button
          onClick={() => setActive("tourist")}
          className={`px-4 py-2 rounded font-medium transition ${
            active === "tourist" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Tourist Spot
        </button>
      </nav>

      {/* 🏙️ Main City Section */}
      {active === "main" && (
        <section className="relative h-screen w-full flex items-center justify-center">
          {/* 4 corner images */}
          <img
            src="road1.jpg"
            alt="NY1"
            className="absolute top-4 left-4 w-40 h-40 rounded-lg object-cover shadow-lg"
          />
          <img
            src="road2.jpg"
            alt="NY2"
            className="absolute top-4 right-4 w-40 h-40 rounded-lg object-cover shadow-lg"
          />
          <img
            src="road3.jpg"
            alt="NY3"
            className="absolute bottom-4 left-4 w-40 h-40 rounded-lg object-cover shadow-lg"
          />
          <img
            src="road4.jpg"
            alt="NY4"
            className="absolute bottom-4 right-4 w-40 h-40 rounded-lg object-cover shadow-lg"
          />

          <div className="text-center bg-black/60 text-white px-8 py-6 rounded-lg">
            <h1 className="text-5xl font-bold">Welcome to New York</h1>
            <p className="mt-4 text-lg max-w-2xl">
              The city that never sleeps — where dreams, lights, and culture come alive!
            </p>
          </div>
        </section>
      )}

      {/* 📖 About Section */}
      {active === "about" && (
        <section className="pt-24 pb-12 px-6 text-center w-full max-w-6xl">
          <h2 className="text-4xl font-bold mb-8 text-blue-600">About New York</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
            {[
              "city.jpg",
              "spot2.jpg",
              "tour2.jpg",
              "spot4.jpg",
              "spot5.jpg",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="New York View"
                className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
              />
            ))}
          </div>

          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            New York City is a global hub of culture, finance, and fashion. Known for its skyline,
            art, and diversity — it’s home to over 8 million people and welcomes millions of
            visitors each year. The city’s vibrant energy makes it one of the most iconic places on Earth.
          </p>
        </section>
      )}

      {/* 🗽 Tourist Spot Section */}
      {active === "tourist" && (
        <section className="pt-24 pb-12 px-6 text-center w-full max-w-5xl">
          <h2 className="text-4xl font-bold mb-8 text-blue-600">Top Tourist Spots</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Spot 1 */}
            <div className="flex flex-col items-center">
              <img
                src="spot1.jpg"
                alt="Statue of Liberty"
                className="rounded-lg shadow-md mb-4"
              />
              <h3 className="font-semibold text-xl mb-2">Statue of Liberty</h3>
              <p className="text-gray-700">
                The symbol of freedom and democracy, this world-famous statue welcomes visitors from around the globe.
              </p>
            </div>

            {/* Spot 2 */}
            <div className="flex flex-col items-center">
              <img
                src="tour1.jpg"
                alt="Times Square"
                className="rounded-lg shadow-md mb-4"
              />
              <h3 className="font-semibold text-xl mb-2">Times Square</h3>
              <p className="text-gray-700">
                The heart of Manhattan — dazzling billboards, theaters, and a vibrant nightlife make it unforgettable.
              </p>
            </div>

            {/* Spot 3 */}
            <div className="flex flex-col items-center">
              <img
                src="spot3.jpg"
                alt="Central Park"
                className="rounded-lg shadow-md mb-4"
              />
              <h3 className="font-semibold text-xl mb-2">Central Park</h3>
              <p className="text-gray-700">
                A peaceful escape in the middle of the city — ideal for walks, picnics, and outdoor fun.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
