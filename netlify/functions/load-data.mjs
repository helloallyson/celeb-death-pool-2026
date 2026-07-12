import { getStore } from "@netlify/blobs";

export default async (req) => {
  try {
    const store = getStore("death-pool-data");
    const data = await store.get("scored-picks", { type: "json" });
    return new Response(JSON.stringify({ data: data || null }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ data: null, error: err.message }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
};

export const config = { path: "/api/load-data" };
