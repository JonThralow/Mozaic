export async function GET() {
  return new Response(JSON.stringify({ ok: true, msg: "MosaicMind API ready" }), {
    headers: { "Content-Type": "application/json" },
  });
}
