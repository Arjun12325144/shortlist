export async function api(method = "GET", id = "", data) {
  const response = await fetch("/api/jobs/" + id, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (response.status === 204) return;
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw Error("API unavailable. Check the server and MongoDB.");
  const result = await response.json();
  if (!response.ok) throw Error(result.error);
  return result;
}
