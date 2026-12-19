
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        success: true,
        app: "FAST STORE",
        status: "online",
        version: "1.0.0"
      });
    }

    if (url.pathname === "/") {
      return new Response(
        "FAST STORE - Sistem Layanan IMEI",
        {
          headers: {
            "content-type": "text/plain; charset=UTF-8"
          }
        }
      );
    }

    return Response.json({
      success: false,
      message: "Halaman tidak ditemukan"
    }, { status: 404 });
  }
};
