// Static assets ignore Range requests; iOS Safari needs them to play video.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "developer-roblox.myghostly.com") {
      url.hostname = "dev.myghostly.com";
      return Response.redirect(url.toString(), 301);
    }
    const range = request.headers.get("Range");
    const res = await env.ASSETS.fetch(request);
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!m || res.status !== 200 || (!m[1] && !m[2])) return res;
    const body = await res.arrayBuffer();
    const size = body.byteLength;
    const start = m[1] ? Number(m[1]) : Math.max(size - Number(m[2]), 0);
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    const headers = new Headers(res.headers);
    headers.set("Accept-Ranges", "bytes");
    if (start >= size || start > end) {
      headers.set("Content-Range", `bytes */${size}`);
      headers.set("Content-Length", "0");
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(body.slice(start, end + 1), { status: 206, headers });
  },
};
