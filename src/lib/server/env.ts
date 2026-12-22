import "server-only";

export function getApiUrl(): URL | null {
  const value = process.env.API_URL?.trim();

  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    const validProtocol =
      url.protocol === "http:" ||
      url.protocol === "https:";

    if (
      !validProtocol ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.pathname !== "/"
    ) {
      return null;
    }

    return url;
  } catch {
    return null;
  }
}
