export async function readJsonResponse(res, fallbackMessage) {
  const contentType = res.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    const body = await res.text();
    const preview = body.trim().slice(0, 120);
    throw new Error(
      `${fallbackMessage}. The server returned non-JSON content (${res.status}). ${preview || 'No response body.'}`
    );
  }

  return res.json();
}
