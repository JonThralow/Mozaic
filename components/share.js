export function encodeProfile(payload) {
  const json = JSON.stringify(payload);
  const b64 = typeof window === "undefined"
    ? Buffer.from(json).toString("base64url")
    : btoa(json).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/,'');
  return b64;
}
export function decodeProfile(b64) {
  try {
    const json = typeof window === "undefined"
      ? Buffer.from(b64, "base64url").toString("utf8")
      : atob(b64.replace(/-/g,'+').replace(/_/g,'/'));
    return JSON.parse(json);
  } catch {
    return null;
  }
}
