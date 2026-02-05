import { ImageWithFallback } from "./figma/ImageWithFallback";

type Artist = {
  id: number;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
};

const artists: Artist[] = [
  {
    id: 1,
    name: "Marina Rodriguez",
    specialty: "Abstract Expressionism",
    bio: "Marina creates vibrant abstract works that explore the intersection of color and emotion. Her pieces have been featured in galleries across Europe and North America.",
    imageUrl: "https://images.unsplash.com/photo-1578248215147-fc12af9685de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBhcnRpc3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQzMjIyODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "James Chen",
    specialty: "Contemporary Portraiture",
    bio: "James specializes in contemporary portraits that capture the essence of his subjects with striking realism and depth. His work has won numerous international awards.",
    imageUrl: "https://images.unsplash.com/photo-1741805190547-6da79a18b41a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwYXJ0aXN0JTIwc3R1ZGlvfGVufDF8fHx8MTc2NDMyMjI4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Sarah Williams",
    specialty: "Landscape Painting",
    bio: "Sarah's landscape paintings transport viewers to serene natural settings. Her mastery of light and atmosphere has made her one of the most sought-after landscape artists today.",
    imageUrl: "https://images.unsplash.com/photo-1560871839-3a47cf59320c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBhaW50ZXJ8ZW58MXx8fHwxNzY0MzIyMjg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function Artists() {
  return (
    <section id="artists" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Featured Artists</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Meet the talented artists behind our stunning collection
          </p>
        </div>

        <div className="space-y-16">
          {artists.map((artist, index) => (
            <div
              key={artist.id}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-8 items-center`}
            >
              <div className="lg:w-1/2">
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={artist.imageUrl}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:w-1/2 space-y-4">
                <h3 className="text-3xl">{artist.name}</h3>
                <p className="text-gray-500">{artist.specialty}</p>
                <p className="text-gray-700 leading-relaxed">{artist.bio}</p>
                <button className="bg-gray-900 text-white px-6 py-3 hover:bg-gray-800 transition-colors mt-4">
                  View Works
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
