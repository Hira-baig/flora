import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFDF5]">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-100 via-sky-100 to-lime-100">
        <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-5xl font-extrabold text-pink-700 leading-tight">
              Lily & Lavender
            </h1>

            <p className="text-gray-700 mt-6 text-lg leading-8">
              Welcome to Lily & Lavender, where every flower tells a beautiful
              story. We create elegant bouquets and floral arrangements filled
              with freshness, beauty, and love for every special occasion.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-full font-semibold transition">
                Shop Now
              </button>

              <button className="border-2 border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white px-6 py-3 rounded-full font-semibold transition">
                Explore Flowers
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src="/flower1.jpeg"
              alt="Flowers"
              width={550}
              height={550}
              className="rounded-3xl shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* About Section */}

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-pink-700">
            Bloom With Elegance
          </h2>

          <p className="mt-5 text-gray-600 max-w-3xl mx-auto text-lg">
            Our flowers are carefully selected to bring happiness, warmth, and
            unforgettable memories. From romantic roses to graceful lilies and
            calming lavender, every bouquet is crafted with love.
          </p>

        </div>
      </section>

      {/* Flower Collection */}

      <section className="py-20 bg-lime-50">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center text-pink-700 mb-12">
            Our Flower Collection
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 duration-300">
              <Image
                src="/flower2.jpeg"
                alt="Lilies"
                width={500}
                height={350}
                className="w-full h-72 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-pink-600">
                  Elegant Lilies
                </h3>

                <p className="text-gray-600 mt-3">
                  Graceful lilies symbolize purity and elegance, making every
                  bouquet unforgettable.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 duration-300">
              <Image
                src="/flower3.jpeg"
                alt="Lavender"
                width={500}
                height={350}
                className="w-full h-72 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-pink-600">
                  Lavender
                </h3>

                <p className="text-gray-600 mt-3">
                  Fresh lavender brings calmness, beauty, and a relaxing floral
                  fragrance to your home.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 duration-300">
              <Image
                src="/flower4.jpeg"
                alt="Bouquet"
                width={500}
                height={350}
                className="w-full h-72 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-pink-600">
                  Premium Bouquets
                </h3>

                <p className="text-gray-600 mt-3">
                  Handcrafted flower bouquets designed for birthdays,
                  anniversaries, weddings, and every joyful celebration.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}

      <section className="py-20 bg-sky-100">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center text-pink-700 mb-12">
            Why Choose Lily & Lavender?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-center">

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-pink-600">
                Fresh Flowers
              </h3>

              <p className="text-gray-600 mt-4">
                Delivered fresh every day to keep your special moments blooming.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-pink-600">
                Beautiful Designs
              </h3>

              <p className="text-gray-600 mt-4">
                Elegant floral arrangements crafted by expert florists.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-pink-600">
                Fast Delivery
              </h3>

              <p className="text-gray-600 mt-4">
                Safe and quick delivery to make every surprise memorable.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}

      <footer className="bg-pink-700 text-white py-8 text-center">
        <h2 className="text-3xl font-bold">
          Lily & Lavender
        </h2>

        <p className="mt-3">
          Bringing beauty, fragrance, and happiness through every flower.
        </p>

        <p className="mt-4 text-sm">
          © 2026 Lily & Lavender. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}