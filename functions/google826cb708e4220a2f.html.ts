export const onRequest: PagesFunction = async () => {
  return new Response("google-site-verification: google826cb708e4220a2f.html\n", {
    headers: { "content-type": "text/html; charset=utf-8" },
  })
}
