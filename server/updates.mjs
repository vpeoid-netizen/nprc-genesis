const PAGE = "https://www.facebook.com/ParSUNPRC"

export const POST_LIMIT = 10

export const seedPosts = [
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02Uv3xPhqLnNqiabgwE87cC7yE9u8tHXu6PDt1Uj7yaWSn9rdTEWbg5x4JQWq4YwE6l" },
  { url: "https://www.facebook.com/reel/1446581264224475/" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid0fM5QbhxwP7gwhQtyfMnsDKo4PjpYSdw3xDDugktgyTVAmehRQWRFpqDrFBaSyMySl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid021jGyTayGz5pW3bWGUWyxsv9ALVGnR31zXb9VzSwEjBVyzYMFGmX1UbEd8YiXZnhcl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02j9TiCEUsZT3NN2SKTA5fBdpCVerqkQqCyx5cSw92yrUfHb1vfCPoR1ESCX6LHuyVl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02yRvsauYJ1n8jaiB25EMtwvf1icNABWKDYyW75u9wUEgJ5RzQE38LLnNK36ASSjv8l" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid0f7kdtytS87pwYWFbZr1aLMaPY75P3aaE59bDGiJNNRSaAxLpi3pTTZPVBSHdbMsTl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02n1a2sj5BTA614iSFmsDb2oFcSDPcnP6oJ3Q2SEbDZuqNoxznNxv8QNCWszG5syg5l" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid0s5nPcwEBuph3CcPtSQeyEQuns8JqhBAN2mkh65KZPGLgoLNGsVzePHLDaVLMMudDl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid05wucQnUbxs7RoQ1A4YgB236dkQJwa3N8zzeHQoz4N5FcDZyhLk2Qat5yoN1aX79gl" },
]

export async function facebookUpdates() {
  const token = process.env.FACEBOOK_PAGE_TOKEN
  if (!token) return { source: "page", page: PAGE, posts: seedPosts }

  try {
    const endpoint = new URL("https://graph.facebook.com/v21.0/ParSUNPRC/posts")
    endpoint.searchParams.set("fields", "permalink_url,created_time")
    endpoint.searchParams.set("limit", String(POST_LIMIT))
    endpoint.searchParams.set("access_token", token)
    const response = await fetch(endpoint, { headers: { Accept: "application/json" } })
    const data = await response.json()
    const posts = Array.isArray(data?.data)
      ? data.data
          .map((post) => ({ url: post.permalink_url, created: post.created_time }))
          .filter((post) => typeof post.url === "string" && post.url.startsWith("https://"))
          .slice(0, POST_LIMIT)
      : []
    if (!posts.length) return { source: "page", page: PAGE, posts: seedPosts }
    return { source: "graph", page: PAGE, posts }
  } catch {
    return { source: "page", page: PAGE, posts: seedPosts }
  }
}
