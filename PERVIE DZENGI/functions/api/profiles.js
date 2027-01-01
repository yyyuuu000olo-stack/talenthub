// Этот код выполняется на серверах Cloudflare Workers / Pages
export async function onRequestGet(context) {
    try {
        // Достаем все профили из базы данных Cloudflare KV
        const data = await context.env.PROFILES_KV.get("all_profiles");
        return new Response(data || "[]", {
            headers: { 
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*" 
            }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), { status: 500 });
    }
}

export async function onRequestPost(context) {
    try {
        // Получаем новую анкету с картинками от браузера
        const newProfile = await context.request.json();

        // Достаем текущий список из базы Cloudflare
        const currentData = await context.env.PROFILES_KV.get("all_profiles");
        let profiles = currentData ? JSON.parse(currentData) : [];

        // Добавляем новую анкету в начало списка
        profiles.unshift(newProfile);

        // Сохраняем обновленный список обратно в серверную базу Cloudflare
        await context.env.PROFILES_KV.put("all_profiles", JSON.stringify(profiles));

        return new Response(JSON.stringify({ success: true, profile: newProfile }), {
            headers: { "Content-Type": "application/json" }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), { status: 500 });
    }
}