import clientPromise from "@/lib/mongodb"

export async function POST(request) {
    const body = await request.json()
    const client = await clientPromise
    const db = client.db("bitlinks")
    const collection = db.collection("url")

    const result = await collection.insertOne({
        url: body.url,
        slug: body.shorturl
    })

  return Response.json({success: true, error: false, message: 'URL saved successfully' })
}