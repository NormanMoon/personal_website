// Step 1 of the /admin GitHub login: send the editor's login popup to GitHub.
// Needs GITHUB_CLIENT_ID set in Netlify's environment variables.
export default async (req) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) return new Response("GITHUB_CLIENT_ID is not set in Netlify.", { status: 500 });

  const url = new URL(req.url);
  const state = crypto.randomUUID();
  const github = new URL("https://github.com/login/oauth/authorize");
  github.searchParams.set("client_id", clientId);
  github.searchParams.set("redirect_uri", `${url.origin}/api/callback`);
  github.searchParams.set("scope", url.searchParams.get("scope") || "repo");
  github.searchParams.set("state", state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: github.toString(),
      // Checked in callback.js so only logins started here are accepted.
      "Set-Cookie": `oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
    },
  });
};

export const config = { path: "/api/auth" };
