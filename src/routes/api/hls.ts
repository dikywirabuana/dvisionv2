import { createFileRoute } from "@tanstack/react-router";

function isBlockedHost(host: string) {
  const h = host.toLowerCase();
  return (
    h === "localhost" ||
    h === "0.0.0.0" ||
    h === "::1" ||
    h.endsWith(".local") ||
    /^127\./.test(h) ||
    /^10\./.test(h) ||
    /^192\.168\./.test(h) ||
    /^169\.254\./.test(h) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(h)
  );
}

async function proxyHls(request: Request) {
  const raw = new URL(request.url).searchParams.get("u");
  if (!raw) return new Response("URL wajib diisi", { status: 400 });
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return new Response("URL tidak valid", { status: 400 });
  }
  if (!["http:", "https:"].includes(url.protocol)) {
    return new Response("Protokol tidak didukung", { status: 400 });
  }
  if (isBlockedHost(url.hostname)) {
    return new Response("Alamat jaringan privat tidak diizinkan", {
      status: 403,
    });
  }
  try {
    const upstream = await fetch(url.toString(), {
      headers: {
        "user-agent": "Mozilla/5.0 DVISION-AI/1.1",
        accept: "*/*",
        referer: `${url.protocol}//${url.host}/`,
      },
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
    });
    if (!upstream.ok) {
      return new Response("Stream tidak tersedia", { status: upstream.status });
    }
    const type =
      upstream.headers.get("content-type") ??
      "application/vnd.apple.mpegurl";
    if (type.includes("mpegurl") || url.pathname.endsWith(".m3u8")) {
      let body = await upstream.text();
      const finalUrl = new URL(upstream.url || url.toString());
      body = body
        .split("\n")
        .map((line) => {
          const value = line.trim();
          if (!value) return line;
          if (value.startsWith("#")) {
            return line.replace(/URI="([^"]+)"/g, (_match, uri: string) => {
              const absolute = new URL(uri, finalUrl).toString();
              return `URI="/api/hls?u=${encodeURIComponent(absolute)}"`;
            });
          }
          const absolute = new URL(value, finalUrl).toString();
          return `/api/hls?u=${encodeURIComponent(absolute)}`;
        })
        .join("\n");
      return new Response(body, {
        headers: {
          "content-type": type,
          "cache-control": "no-store",
          "access-control-allow-origin": "*",
        },
      });
    }
    return new Response(upstream.body, {
      headers: {
        "content-type": type,
        "cache-control": "public, max-age=5",
        "access-control-allow-origin": "*",
      },
    });
  } catch {
    return new Response("Gagal mengambil stream", { status: 502 });
  }
}

export const Route = createFileRoute("/api/hls")({
  server: {
    handlers: {
      GET: async ({ request }) => proxyHls(request),
      OPTIONS: async () =>
        new Response(null, {
          status: 204,
          headers: {
            "access-control-allow-origin": "*",
            "access-control-allow-methods": "GET, OPTIONS",
            "access-control-allow-headers": "*",
          },
        }),
    },
  },
});
