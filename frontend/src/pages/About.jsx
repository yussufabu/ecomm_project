import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 text-gray-800">

      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center bg-black text-white">
        <img
          src="/about-hero.jpg"
          alt="About"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Us</h1>
          <p className="max-w-xl mx-auto text-lg text-gray-200">
            We build simple, reliable, and stylish products for everyday life.
          </p>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="py-16 px-6 md:px-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <img
            src="/about-story.jpg"
            alt="Our Story"
            className="rounded-2xl shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-semibold mb-4">Our Story</h2>

            <p className="text-gray-600 leading-relaxed mb-4">
              Our store started with a simple goal: make quality products
              accessible without stress. We focus on clean design, reliable
              delivery, and a smooth shopping experience.
            </p>

            <p className="text-gray-600 leading-relaxed">
              From a small idea to a growing brand, we continue to improve and
              serve customers better every day.
            </p>
          </div>

        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="bg-white py-16 px-6 md:px-20">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold">Why Choose Us</h2>

          <p className="text-gray-500 mt-2">
            What makes us different
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {["Quality Products", "Fast Delivery", "Secure Payment"].map(
            (item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-2">
                  {item}
                </h3>

                <p className="text-gray-600 text-sm">
                  We ensure top-level service and reliability in everything we
                  offer.
                </p>
              </div>
            )
          )}

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 text-center bg-black text-white px-6">

        <h2 className="text-3xl font-semibold mb-4">
          Start Shopping Today
        </h2>

        <p className="text-gray-300 mb-6">
          Discover products designed to fit your lifestyle.
        </p>

        <a
          href="/shop"
          className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition"
        >
          Shop Now
        </a>

      </section>

    </div>
  );
};

export default About;
     