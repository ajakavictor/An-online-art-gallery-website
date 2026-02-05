import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type Artwork = {
  id: number;
  title: string;
  artist: string;
  category: string;
  price: string;
  imageUrl: string;
};

const artworks: Artwork[] = [
  {
    id: 1,
    title: "Ethereal Dreams",
    artist: "Marina Rodriguez",
    category: "Abstract",
    price: "$3,200",
    imageUrl: "https://images.unsplash.com/flagged/photo-1567934150921-7632371abb32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhaW50aW5nfGVufDF8fHx8MTc2NDIxNzA5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    title: "Portrait in Blue",
    artist: "James Chen",
    category: "Portrait",
    price: "$4,500",
    imageUrl: "https://images.unsplash.com/photo-1574184180347-527304c53004?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBhaW50aW5nfGVufDF8fHx8MTc2NDMwOTcwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    title: "Mountain Serenity",
    artist: "Sarah Williams",
    category: "Landscape",
    price: "$2,800",
    imageUrl: "https://images.unsplash.com/photo-1688588426729-dc4f7bdb8fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGUlMjBwYWludGluZ3xlbnwxfHx8fDE3NjQyOTA2MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    title: "Modern Form",
    artist: "David Park",
    category: "Sculpture",
    price: "$5,600",
    imageUrl: "https://images.unsplash.com/photo-1691957713140-a9a042252202?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzY3VscHR1cmV8ZW58MXx8fHwxNzY0MjczOTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 5,
    title: "Urban Reflections",
    artist: "Elena Martinez",
    category: "Contemporary",
    price: "$3,900",
    imageUrl: "https://images.unsplash.com/photo-1522878308970-972ec5eedc0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzY0MzIyMjYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 6,
    title: "Chromatic Harmony",
    artist: "Alex Thompson",
    category: "Abstract",
    price: "$4,200",
    imageUrl: "https://images.unsplash.com/photo-1705254613735-1abb457f8a60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFydHdvcmt8ZW58MXx8fHwxNzY0MjkwNjMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

const categories = ["All", "Abstract", "Portrait", "Landscape", "Sculpture", "Contemporary"];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArtworks =
    selectedCategory === "All"
      ? artworks
      : artworks.filter((artwork) => artwork.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Our Collection</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through our carefully curated selection of artworks spanning various styles and mediums
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 transition-colors ${
                selectedCategory === category
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Artwork Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArtworks.map((artwork) => (
            <div
              key={artwork.id}
              className="group perspective-1000 h-[500px]"
              style={{ perspective: "1000px" }}
            >
              <div className="relative w-full h-full transition-transform duration-700 group-hover:[transform:rotateY(180deg)]" style={{ transformStyle: "preserve-3d" }}>
                {/* Front of card */}
                <div className="absolute inset-0 bg-white overflow-hidden shadow-lg" style={{ backfaceVisibility: "hidden" }}>
                  <div className="aspect-square overflow-hidden">
                    <ImageWithFallback
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl mb-2">{artwork.title}</h3>
                    <p className="text-gray-600">by {artwork.artist}</p>
                  </div>
                </div>
                
                {/* Back of card */}
                <div className="absolute inset-0 bg-gray-900 text-white p-8 flex flex-col justify-center shadow-lg" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                  <h3 className="text-2xl mb-4">{artwork.title}</h3>
                  <p className="text-gray-300 mb-4">by {artwork.artist}</p>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Category:</span>
                      <span>{artwork.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Price:</span>
                      <span className="text-xl">{artwork.price}</span>
                    </div>
                  </div>
                  <button className="bg-white text-gray-900 px-6 py-3 hover:bg-gray-100 transition-colors mt-auto">
                    Inquire Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
