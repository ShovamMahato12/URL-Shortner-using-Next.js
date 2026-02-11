import Link from "next/link"

const Footer = () => {
  return (
    <footer className="bg-purple-800 text-white mt-16">
      
      <div className="
        max-w-7xl 
        mx-auto 
        px-6 
        py-10 
        grid 
        grid-cols-1 
        md:grid-cols-3 
        gap-8
      ">

        {/* Brand / About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">BitLinks</h2>
          <p className="text-purple-200 text-sm leading-relaxed">
            BitLinks is a simple and fast URL shortener designed to make sharing links easy. 
            No tracking, no unnecessary signup — just quick and clean link shortening.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-purple-200">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <Link href="/about" className="hover:text-white transition">About</Link>
            <Link href="/shorten" className="hover:text-white transition">Shorten URL</Link>
            <Link href="/contact" className="hover:text-white transition">Contact Us</Link>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <ul className="flex flex-col gap-2 text-purple-200 text-sm">
            <li>
              📧 Email: 
              <a 
                href="mailto:msubham150@gmail.com" 
                className="hover:text-white ml-1"
              >
                msubham150@gmail.com
              </a>
            </li>

            <li>
              📞 Phone: 
              <a 
                href="tel:+917029267105" 
                className="hover:text-white ml-1"
              >
                +91 7029267105
              </a>
            </li>

            <li>
              💻 GitHub: 
              <a 
                href="https://github.com/ShovamMahato12" 
                target="_blank"
                className="hover:text-white ml-1"
              >
                github.com/ShovamMahato12
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-purple-700 text-center py-4 text-sm text-purple-300">
        © {new Date().getFullYear()} BitLinks. Built by Shovam Mahato
      </div>

    </footer>
  )
}

export default Footer
