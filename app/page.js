import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-purple-100 min-h-screen">
      
      <section className="
        grid 
        grid-cols-1 
        md:grid-cols-2 
        items-center 
        px-6 
        md:px-12 
        lg:px-20 
        py-10
      ">

        {/* Left Content */}
        <div className="
          flex 
          flex-col 
          gap-4 
          justify-center 
          items-center 
          md:items-start 
          text-center 
          md:text-left
        ">

          {/* Heading */}
          <p className="
            font-bold 
            text-2xl 
            sm:text-3xl 
            md:text-4xl 
            lg:text-5xl
          ">
            The best URL shortner
          </p>

          {/* Description */}
          <p className="
            max-w-xl 
            text-sm 
            sm:text-base 
            md:text-lg 
            text-gray-700
          ">
            We are the most straightforward URL shortener in the world. 
            Most other URL shorteners track you or require sign up. 
            We understand your needs and created this simple URL shortener.
          </p>

          {/* Buttons */}
          <div className="flex gap-3 text-white flex-wrap justify-center md:justify-start">
            <Link href="/shorten">
              <button className="bg-purple-500 shadow-lg rounded-lg font-bold px-5 py-2 hover:bg-purple-600 transition">
                Try Now
              </button>
            </Link>

            <Link href="https://github.com/">
              <button className="bg-purple-500 shadow-lg rounded-lg font-bold px-5 py-2 hover:bg-purple-600 transition">
                GitHub
              </button>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="
          relative 
          w-full 
          h-[250px] 
          sm:h-[300px] 
          md:h-[350px] 
          lg:h-[450px]
          mt-8 
          md:mt-0
        ">
          <Image
            className="object-contain mix-blend-darken"
            alt="Vector illustration"
            src="/vector.png"
            fill
            priority
          />
        </div>

      </section>
    </main>
  );
}
