export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Обработка запросов к базе данных анкет
    if (url.pathname === "/api/profiles") {
      if (request.method === "GET") {
        const data = await env.PROFILES_KV.get("all_profiles");
        return new Response(data || "[]", {
          headers: { "Content-Type": "application/json" }
        });
      }

      if (request.method === "POST") {
        const newProfile = await request.json();
        const currentData = await env.PROFILES_KV.get("all_profiles");
        let profiles = currentData ? JSON.parse(currentData) : [];
        profiles.unshift(newProfile);
        await env.PROFILES_KV.put("all_profiles", JSON.stringify(profiles));
        return new Response(JSON.stringify({ success: true }), {
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    // Отдача страниц сайта (HTML, картинок)
    return env.ASSETS.fetch(request);
  }
};
