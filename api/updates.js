import { facebookUpdates } from "../server/updates.mjs"

export default async function handler(_req, res) {
  const body = await facebookUpdates()
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=1800")
  res.status(200).json(body)
}
