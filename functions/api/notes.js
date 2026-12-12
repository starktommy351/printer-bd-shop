export async function onRequestGet(context) {
    const { env } = context;
    const { results } = await env.DB.prepare(
        "SELECT id, content FROM notes ORDER BY id DESC"
    ).all();

    return Response.json(results);
}

export async function onRequestPost(context) {
    const { request, env } = context;
    const { content } = await request.json();

    if (!content) {
        return Response.json({ error: "Content required" }, { status: 400 });
    }

    await env.DB.prepare(
        "INSERT INTO notes (content) VALUES (?)"
    ).bind(content).run();

    return Response.json({ success: true });
}
