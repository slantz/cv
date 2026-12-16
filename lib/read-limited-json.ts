type JsonBodyResult = { value: unknown; error?: never; status?: never } |
  { value?: never; error: string; status: number }

export async function readLimitedJson(request: Request, maxBytes: number): Promise<JsonBodyResult> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return { error: "Expected JSON", status: 415 }
  }

  const contentLength = Number(request.headers.get("content-length"))
  if (contentLength > maxBytes) {
    return { error: "Request too large", status: 413 }
  }

  const reader = request.body?.getReader()
  if (!reader) return { error: "Invalid JSON", status: 400 }

  const decoder = new TextDecoder("utf-8", { fatal: true })
  let bytes = 0
  let text = ""
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > maxBytes) {
        void reader.cancel()
        return { error: "Request too large", status: 413 }
      }
      text += decoder.decode(value, { stream: true })
    }
    text += decoder.decode()
    return { value: JSON.parse(text) }
  } catch {
    return { error: "Invalid JSON", status: 400 }
  }
}
