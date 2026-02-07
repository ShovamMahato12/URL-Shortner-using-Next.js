"use client"
import React from 'react'
import { useState } from 'react'

const Shorten = () => {
  const [url, seturl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [generated, setgenerated] = useState(false)

  const handleChange = (first, e) => {
    if (first === "url") {
      seturl(e.target.value)
    } else {
      setshorturl(e.target.value)
    }
  }
  const generate = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "url": url,
      "shorturl": shorturl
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
        console.log(result)
        alert(result.message)
      
      })
      .catch((error) => console.error(error));
  }

  return (
    <div className='mx-auto  px-10 max-w-lg  my-16 py-8 rounded-lg bg-purple-100 flex flex-col gap-4'>
      <h1 className='font-bold text-2xl  '>Generate your short URLs</h1>
      <div className='flex flex-col gap-2'>
        <input type="text "
          value={url}
          className='px-4  py-2 focus:outline-purple-600 rounded-md bg-white'
          placeholder='Enter your URL'
          onChange={(e) => { seturl(e.target.value) }} />

        <input type="text"
          value={shorturl}
          className='px-4  py-2 focus:outline-purple-600 rounded-md bg-white'
          placeholder='Enter your preferred short URL text'
          onChange={(e) => { setshorturl(e.target.value) }} />
        <button onClick={generate} className='bg-purple-500 shadow-lg rounded-lg my-3 font-bold p-3 py-1 hover:bg-purple-600 text-white'>Generate</button>
      </div>
    </div>
  )
}

export default Shorten
