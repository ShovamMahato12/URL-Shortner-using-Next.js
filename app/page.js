
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <main className="bg-purple-100">
    <section  className="grid grid-cols-2">
      <div className="flex flex-col gap-4 justify-center items-center">
    <p className="text-4xl font-bold">The best URL shortner</p>
    <p className="text-center px-30">We are the most straightforward URL shortener in the world. Most of the other URL shorteners will track you or ask you to sign up for their service. We understand your needs and hence we created this URL shortner</p>
    <div className='flex gap-3 text-white'>
                <Link href="/shorten"><button className='bg-purple-500 shadow-lg rounded-lg font-bold p-3 py-1 hover:bg-purple-600 '>Try Now</button ></Link>
                <Link href="https://github.com/"><button className='bg-purple-500 shadow-lg rounded-lg font-bold p-3 py-1 hover:bg-purple-600 '>GitHub</button></Link>
                 </div>
      </div>

      <div className=" h-[50vh] justify-start relative">
        <Image className="mix-blend-darken" alt="The image on a vector" src={"/vector.png"} fill="true" />
      </div>
    </section>
   </main>
  );
}


