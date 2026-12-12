const PAGE = "https://www.facebook.com/ParSUNPRC"

export const seedPosts = [
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02Uv3xPhqLnNqiabgwE87cC7yE9u8tHXu6PDt1Uj7yaWSn9rdTEWbg5x4JQWq4YwE6l" },
  { url: "https://www.facebook.com/reel/1446581264224475/" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid0fM5QbhxwP7gwhQtyfMnsDKo4PjpYSdw3xDDugktgyTVAmehRQWRFpqDrFBaSyMySl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid021jGyTayGz5pW3bWGUWyxsv9ALVGnR31zXb9VzSwEjBVyzYMFGmX1UbEd8YiXZnhcl" },
]

export async function facebookUpdates() {
  const token = process.env.FACEBOOK_PAGE_TOKEN
  if (!token) return { source: "page", page: PAGE, posts: seedPosts }

  try {
    const endpoint = new URL("https://graph.facebook.com/v21.0/ParSUNPRC/posts")
    endpoint.searchParams.set("fields", "permalink_url,created_time")
    endpoint.searchParams.set("limit", "8")
    endpoint.searchParams.set("access_token", token)
    const response = await fetch(endpoint, { headers: { Accept: "application/json" } })
    const data = await response.json()
    const posts = Array.isArray(data?.data)
      ? data.data
          .map((post) => ({ url: post.permalink_url, created: post.created_time }))
          .filter((post) => typeof post.url === "string" && post.url.startsWith("https://"))
          .slice(0, 8)
      : []
    if (!posts.length) return { source: "page", page: PAGE, posts: seedPosts }
    return { source: "graph", page: PAGE, posts }
  } catch {
    return { source: "page", page: PAGE, posts: seedPosts }
  }
}
