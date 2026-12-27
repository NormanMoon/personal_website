// Step 2 of the /admin GitHub login: GitHub sends the user back here; trade the
// one-time code for a token and hand it to the editor window that opened the popup.
// Needs GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET set in Netlify's environment variables.
export default async (req) => {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookieState = (req.headers.get("cookie") || "").match(/(?:^|;\s*)oauth_state=([^;]+)/)?.[1];

  let result;
  if (!code || !state || state !== cookieState) {
    result = { status: "error", content: { message: "Login expired or was not started from this site. Try again." } };
  } else {
    const res = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${url.origin}/api/callback`,
      }),
    });
    const data = await res.json().catch(() => ({}));
    result = data.access_token
      ? { status: "success", content: { token: data.access_token, provider: "github" } }
      : { status: "error", content: { message: data.error_description || "GitHub did not return a token." } };
  }

  // Decap CMS handshake: popup says "authorizing", editor replies, popup sends the result.
  // Only ever sent to this site's own origin.
  const message = `authorization:github:${result.status}:${JSON.stringify(result.content)}`;
  const html = `<!doctype html><meta charset="utf-8"><title>Logging in…</title><p>Logging in…</p>
<script>
  const origin = ${JSON.stringify(url.origin)};
  window.addEventListener("message", (e) => {
    if (e.origin !== origin) return;
    window.opener.postMessage(${JSON.stringify(message)}, origin);
    window.close();
  });
  window.opener.postMessage("authorizing:github", origin);
</script>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Set-Cookie": "oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0",
    },
  });
};

export const config = { path: "/api/callback" };
