import Image from "next/image";

export default function Contact() {
  return (
    <main className="bg-gradient-to-b from-purple-50 to-white min-h-screen">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid lg:grid-cols-2 gap-10 items-center">

        {/* TEXT */}
        <div className="space-y-6 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-800">
            Contact Us
          </h1>

          <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
            Have questions, feedback, or collaboration ideas?  
            Feel free to reach out. We usually reply within 24 hours.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="mailto:msubham150@gmail.com"
              className="bg-purple-600 hover:bg-purple-700 transition text-white px-8 py-3 rounded-xl font-semibold shadow-md"
            >
              Email Us
            </a>

            <a
              href="tel:+917029267105"
              className="border border-purple-600 text-purple-700 hover:bg-purple-50 transition px-8 py-3 rounded-xl font-semibold"
            >
              Call Now
            </a>
          </div>
        </div>

        
       {/* IMAGE */}
<div className="w-full flex justify-center">
  <div className="relative w-full max-w-md aspect-[2/1] bg-gradient-to-br from-purple-200 to-purple-400 rounded-2xl shadow-lg p-4">

    <Image
      src="/contaact.jpg"
      alt="Contact Illustration"
      fill
      className="object-contain rounded-xl"
      sizes="(max-width: 768px) 100vw, 400px"
      priority
    />

  </div>
</div>


      </section>

      {/* CONTACT CARD SECTION */}
      <section className="px-4 sm:px-6 pb-14">
        <div className="max-w-4xl mx-auto">

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 space-y-6">

            {/* EMAIL */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b pb-4">
              <span className="font-semibold text-gray-700 text-sm sm:text-base">
                Email
              </span>

              <a
                href="mailto:msubham150@gmail.com"
                className="text-purple-600 hover:text-purple-800 hover:underline break-all"
              >
                msubham150@gmail.com
              </a>
            </div>

            {/* PHONE */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b pb-4">
              <span className="font-semibold text-gray-700 text-sm sm:text-base">
                Phone
              </span>

              <a
                href="tel:+917029267105"
                className="text-purple-600 hover:text-purple-800 hover:underline"
              >
                +91 7029267105
              </a>
            </div>

            {/* GITHUB */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="font-semibold text-gray-700 text-sm sm:text-base">
                GitHub
              </span>

              <a
                href="https://github.com/ShovamMahato12"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:text-purple-800 hover:underline break-all"
              >
                github.com/ShovamMahato12
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* EXTRA CTA STRIP */}
      <section className="bg-purple-600 py-10 px-4 text-center">
        <h2 className="text-white text-xl sm:text-2xl font-semibold mb-4">
          Let’s build something amazing together 🚀
        </h2>

        <a
          href="mailto:msubham150@gmail.com"
          className="inline-block bg-white text-purple-700 font-semibold px-8 py-3 rounded-xl shadow-md hover:scale-105 transition"
        >
          Start Conversation
        </a>
      </section>

    </main>
  );
}
