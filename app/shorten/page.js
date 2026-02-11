"use client"
import React, { useState } from 'react'

const Shorten = () => {

  const [url, seturl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [generated, setgenerated] = useState(false)

  const generate = async () => {

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      url: url,
      shorturl: shorturl
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        seturl("")
        setshorturl("")
        alert(result.message)
      })
      .catch((error) => console.error(error));
  }

  return (
    <div className="
      mx-auto 
      w-[95%] 
      sm:w-[85%] 
      md:w-[70%] 
      lg:w-[500px] 
      my-10 
      sm:my-14 
      px-5 
      sm:px-8 
      py-6 
      sm:py-8 
      rounded-xl 
      bg-purple-100 
      flex 
      flex-col 
      gap-5 
      shadow-md
    ">

      {/* Heading */}
      <h1 className="
        font-bold 
        text-xl 
        sm:text-2xl 
        md:text-3xl
        text-center 
        sm:text-left
      ">
        Generate your short URLs
      </h1>

      {/* Inputs */}
      <div className="flex flex-col gap-3">

        <input
          type="text"
          value={url}
          className="
            px-4 
            py-2.5 
            text-sm 
            sm:text-base
            focus:outline-purple-600 
            rounded-md 
            bg-white 
            w-full
          "
          placeholder="Enter your URL"
          onChange={(e) => seturl(e.target.value)}
        />

        <input
          type="text"
          value={shorturl}
          className="
            px-4 
            py-2.5 
            text-sm 
            sm:text-base
            focus:outline-purple-600 
            rounded-md 
            bg-white 
            w-full
          "
          placeholder="Enter your preferred short URL text"
          onChange={(e) => setshorturl(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={generate}
          className="
            bg-purple-500 
            shadow-lg 
            rounded-lg 
            mt-2 
            font-bold 
            py-2.5 
            sm:py-3
            text-sm 
            sm:text-base
            hover:bg-purple-600 
            text-white 
            transition
          "
        >
          Generate
        </button>

      </div>
    </div>
  )
}

export default Shorten
