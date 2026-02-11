import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <main className="bg-gradient-to-b from-purple-50 to-white min-h-screen">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid lg:grid-cols-2 gap-10 items-center">

        {/* TEXT */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-800 leading-tight">
            About BitLinks
          </h1>

          <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
            BitLinks is a fast, privacy-focused URL shortener built to make link
            sharing simple and clean. Unlike many services, we don’t track users
            or force signups. We focus on speed, simplicity and reliability.
          </p>

          <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
            Our mission is to provide developers, creators and businesses a
            lightweight and powerful link shortening experience.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            
            <Link href="/shorten">
              <button className="bg-purple-600 hover:bg-purple-700 transition text-white px-8 py-3 rounded-xl font-semibold shadow-md">
                Try Now
              </button>
            </Link>

            <Link href="/contact">
              <button className="border border-purple-600 text-purple-700 hover:bg-purple-50 transition px-8 py-3 rounded-xl font-semibold">
                Contact Us
              </button>
            </Link>

          </div>
        </div>

        {/* IMAGE */}
        <div className="relative w-full h-[260px] sm:h-[360px] md:h-[420px] lg:h-[480px]">
          <Image
            src="/about.jpg"
            alt="About BitLinks"
            fill
            priority
            className="object-cover rounded-2xl shadow-lg"
          />
        </div>

      </section>


      {/* MISSION / VISION */}
      <section className="bg-purple-100 py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl sm:text-2xl font-bold text-purple-800 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              To create the simplest and fastest URL shortening experience while
              maintaining user privacy and zero tracking policies.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl sm:text-2xl font-bold text-purple-800 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              To become a trusted global tool for developers and creators who
              value speed, privacy and simplicity.
            </p>
          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="py-12 sm:py-16 text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 mb-6">
          Start shortening links today 🚀
        </h2>

        <Link href="/shorten">
          <button className="bg-purple-600 hover:bg-purple-700 transition text-white px-10 py-4 rounded-xl font-semibold shadow-lg">
            Get Started
          </button>
        </Link>
      </section>

    </main>
  );
}
